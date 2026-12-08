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

/**
 * What happens to a dashboard as a whole: it is created with or without blocks, copied with its blocks, and removed with
 * its blocks, with who got it and with the choice of whoever was using it.
 *
 * Permissions are checked by whoever calls: a page, a form or a web service.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class manager {
    /** @var string A new dashboard starts with no blocks. */
    public const START_EMPTY = 'empty';

    /** @var string A new dashboard starts with a copy of the blocks of the dashboard of Moodle. */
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
    public function create(\stdClass $data, ?int $ownerid, string $start = self::START_EMPTY): dashboard {
        $dashboard = $this->store->create($data, $ownerid);
        if ($start === self::START_STANDARD) {
            $this->blocks->copy_standard($dashboard);
        }
        $this->resolver->reset();
        return $dashboard;
    }

    /**
     * Change a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @param \stdClass $data What changes.
     * @return dashboard The dashboard after the change.
     */
    public function update(dashboard $dashboard, \stdClass $data): dashboard {
        $updated = $this->store->update($dashboard->id, $data);
        $this->resolver->reset();
        return $updated;
    }

    /**
     * Say who gets a dashboard of the site.
     *
     * @param dashboard $dashboard The dashboard.
     * @param audience $audience Who gets it.
     */
    public function assign(dashboard $dashboard, audience $audience): void {
        if (!$dashboard->is_site()) {
            throw new \coding_exception('Only a dashboard of the site is given to people.');
        }
        $this->assignments->set($dashboard->id, $audience);
        $this->resolver->reset();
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
     * Move a dashboard one place up or down.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int $direction A negative number to move it up, a positive one to move it down.
     */
    public function move(dashboard $dashboard, int $direction): void {
        $this->store->move($dashboard->id, $direction);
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

        $transaction = $DB->start_delegated_transaction();
        $data = (object) [
            'name' => get_string('copyof', 'local_multidash', $dashboard->name),
            'description' => $dashboard->description,
            'enabled' => $ownerid !== null,
            'layout' => $dashboard->layout,
        ];
        foreach (array_keys(style::PROPERTIES) as $property) {
            $data->$property = $dashboard->$property;
        }
        $copy = $this->store->create($data, $ownerid);
        $this->blocks->copy($dashboard, $copy);
        $transaction->allow_commit();
        $this->resolver->reset();
        return $copy;
    }

    /**
     * Remove a dashboard, with its blocks, with who got it and with the choice of whoever was using it.
     *
     * @param dashboard $dashboard The dashboard.
     */
    public function delete(dashboard $dashboard): void {
        global $DB;

        $transaction = $DB->start_delegated_transaction();
        $this->blocks->delete_all($dashboard);
        $this->assignments->delete_for_dashboard($dashboard->id);
        $this->resolver->forget($dashboard->id);
        $this->store->delete($dashboard->id);
        $transaction->allow_commit();
    }

    /**
     * Remove every dashboard a person made, when the person is removed.
     *
     * @param int $userid Id of the person.
     */
    public function delete_owned_by(int $userid): void {
        global $DB;

        // The context of the person is gone by now, and their blocks with it, so only the records are left.
        foreach ($DB->get_fieldset_select(store::TABLE, 'id', 'ownerid = :ownerid', ['ownerid' => $userid]) as $id) {
            $this->resolver->forget((int) $id);
            $this->store->delete((int) $id);
        }
    }
}
