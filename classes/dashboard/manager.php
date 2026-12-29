<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_multidash\dashboard;

use local_multidash\audience\assignment_store;
use local_multidash\audience\audience;
use local_multidash\audience\resolver;
use local_multidash\event\dashboard_created;
use local_multidash\event\dashboard_deleted;
use local_multidash\event\dashboard_updated;

/**
 * What happens to a dashboard as a whole: it is created with or without blocks, laid out again with its blocks moved to the
 * regions that are left, copied with its blocks, and removed with its blocks, with who got it and with the choice of whoever
 * was using it.
 *
 * Permissions are checked by whoever calls: a page, a form or a web service.
 *
 * Creating, changing and removing a dashboard is written to the log of the site, once the change is made; moving it in its
 * list is not.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class manager {
    /** @var string A new dashboard starts with no blocks. */
    public const START_EMPTY = 'empty';

    /** @var string A new dashboard starts with a welcome text and a copy of the blocks of the dashboard of Moodle. */
    public const START_STANDARD = 'standard';

    /**
     * Put the manager together.
     *
     * @param store $store The dashboards.
     * @param block_pages $blocks Their blocks.
     * @param assignment_store $assignments Who gets each one.
     * @param resolver $resolver What each person is using.
     */
    public function __construct(
        /** @var store The dashboards. */
        private readonly store $store,
        /** @var block_pages Their blocks. */
        private readonly block_pages $blocks,
        /** @var assignment_store Who gets each one. */
        private readonly assignment_store $assignments,
        /** @var resolver What each person is using. */
        private readonly resolver $resolver,
    ) {
    }

    /**
     * The manager with the stores of the plugin.
     *
     * @return self
     */
    public static function instance(): self {
        return new self(new store(), new block_pages(), new assignment_store(), new resolver());
    }

    /**
     * Create a dashboard.
     *
     * @param \stdClass $data Name, description, enabled and the looks.
     * @param int|null $ownerid The person it belongs to, or null for a dashboard of the site.
     * @param string $start One of the START constants: what blocks it starts with.
     * @return dashboard The new dashboard.
     */
    public function create(\stdClass $data, ?int $ownerid, string $start = self::START_STANDARD): dashboard {
        global $DB;

        // The dashboard and its blocks are made together, so a failure leaves no dashboard half made.
        $transaction = $DB->start_delegated_transaction();
        $dashboard = $this->store->create($data, $ownerid);
        if ($start === self::START_STANDARD) {
            $this->blocks->add_welcome($dashboard);
            $this->blocks->copy_standard($dashboard);
        }
        $transaction->allow_commit();
        $this->resolver->reset();
        $this->record(dashboard_created::class, $dashboard);
        return $dashboard;
    }

    /**
     * Change a dashboard. When its layout loses a column or a section, the blocks that were there move to a region that is
     * left, as {@see layout::relocations()} says.
     *
     * @param dashboard $dashboard The dashboard.
     * @param \stdClass $data What changes.
     * @return dashboard The dashboard after the change.
     */
    public function update(dashboard $dashboard, \stdClass $data): dashboard {
        global $DB;

        $transaction = $DB->start_delegated_transaction();
        $updated = $this->store->update($dashboard->id, $data);
        $moves = $dashboard->layout->relocations($updated->layout);
        if ($moves) {
            $this->blocks->relocate($updated, $moves);
        }
        $transaction->allow_commit();
        $this->resolver->reset();
        $this->record(dashboard_updated::class, $updated);
        return $updated;
    }

    /**
     * Lay a dashboard out again: its sections, each with the widths of its columns.
     *
     * @param dashboard $dashboard The dashboard.
     * @param array $sections The sections from top to bottom, each with id, widths and keepgaps; a section without id is a new one.
     * @return dashboard The dashboard after the change.
     */
    public function set_sections(dashboard $dashboard, array $sections): dashboard {
        return $this->update($dashboard, (object) $dashboard->layout->with_sections($sections)->to_record());
    }

    /**
     * Say who gets a dashboard of the site.
     *
     * @param dashboard $dashboard The dashboard.
     * @param audience $audience Who gets it.
     */
    public function assign(dashboard $dashboard, audience $audience): void {
        if (!$dashboard->is_site() || $dashboard->is_standard()) {
            throw new \coding_exception('Only a dashboard of the site is given to people.');
        }
        $this->assignments->set($dashboard->id, $audience);
        $this->resolver->reset();
        $this->record(dashboard_updated::class, $dashboard);
    }

    /**
     * Enable or disable a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @param bool $enabled Whether people can use it.
     * @return dashboard The dashboard after the change.
     */
    public function set_enabled(dashboard $dashboard, bool $enabled): dashboard {
        return $this->update($dashboard, (object) ['enabled' => $enabled]);
    }

    /**
     * Move a dashboard up or down by as many places as asked.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int $places How many places: negative to move it up, positive to move it down.
     */
    public function move(dashboard $dashboard, int $places): void {
        $this->store->move($dashboard->id, $places);
        $this->resolver->reset();
    }

    /**
     * Copy a dashboard with its blocks. The copy is given to nobody; a copy of the site starts disabled.
     *
     * @param dashboard $dashboard The dashboard to copy.
     * @param int|null $ownerid The person the copy belongs to, or null for a dashboard of the site.
     * @return dashboard The copy.
     */
    public function duplicate(dashboard $dashboard, ?int $ownerid): dashboard {
        global $DB;

        if ($dashboard->is_standard()) {
            throw new \coding_exception('The dashboard of Moodle is copied by Moodle itself, to each person.');
        }
        $transaction = $DB->start_delegated_transaction();
        $data = (object) ([
            'name' => get_string('copyof', 'local_multidash', $dashboard->name),
            'description' => $dashboard->description,
            'descriptionformat' => $dashboard->descriptionformat,
            'showtitle' => $dashboard->showtitle,
            'showdescription' => $dashboard->showdescription,
            'enabled' => $ownerid !== null,
        ] + $dashboard->layout->to_record());
        foreach (array_keys(style::PROPERTIES) as $property) {
            $data->$property = $dashboard->$property;
        }
        $copy = $this->store->create($data, $ownerid);
        $this->blocks->copy($dashboard, $copy);
        $transaction->allow_commit();
        $this->resolver->reset();
        $this->record(dashboard_created::class, $copy);
        return $copy;
    }

    /**
     * Remove a dashboard, with its blocks, with who got it and with the choice of whoever was using it.
     *
     * @param dashboard $dashboard The dashboard.
     * @param bool $notify Whether the owner of a personal dashboard of someone else is told.
     * @return bool|null Whether the notice was sent; null when none was asked for or there is nobody to tell.
     */
    public function delete(dashboard $dashboard, bool $notify = false): ?bool {
        global $DB;

        if ($dashboard->is_standard()) {
            throw new \coding_exception('The dashboard of Moodle is never removed.');
        }
        $transaction = $DB->start_delegated_transaction();
        $this->blocks->delete_all($dashboard);
        $this->assignments->delete_for_dashboard($dashboard->id);
        $this->resolver->forget($dashboard->id);
        $this->store->delete($dashboard->id);
        $transaction->allow_commit();
        $sent = $notify ? (new deletion_notice())->send($dashboard) : null;
        $this->record(dashboard_deleted::class, $dashboard, ['notified' => $sent === true]);
        return $sent;
    }

    /**
     * Remove every dashboard a person made, when the person is removed.
     *
     * @param int $userid Id of the person.
     */
    public function delete_owned_by(int $userid): void {
        // The context of the person is gone by now, and their blocks with it, so only the records are left.
        foreach ($this->store->owned_by($userid) as $dashboard) {
            $this->resolver->forget($dashboard->id);
            $this->store->delete($dashboard->id);
            $this->record(dashboard_deleted::class, $dashboard, ['notified' => false]);
        }
    }

    /**
     * Write to the log of the site what happened to a dashboard.
     *
     * @param string $event The class of the event, one of the dashboard events of the plugin.
     * @param dashboard $dashboard The dashboard.
     * @param array $other What else the event keeps about what happened.
     */
    private function record(string $event, dashboard $dashboard, array $other = []): void {
        $event::for_dashboard($dashboard, $other)->trigger();
    }
}
