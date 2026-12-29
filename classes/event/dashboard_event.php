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

namespace local_multidash\event;

use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;

/**
 * Something that happened to a dashboard, as the log of the site keeps it. The dashboard is the object of the event, the
 * person a personal one belongs to is the related user, and its name is kept in other. The context is the system for every
 * dashboard, since the capabilities of the plugin are of the whole site and a dashboard outlives the context of its owner.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
abstract class dashboard_event extends \core\event\base {
    /**
     * The event of a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @param array $other What else the event keeps about what happened.
     * @return static
     */
    public static function for_dashboard(dashboard $dashboard, array $other = []): static {
        $data = [
            'context' => \context_system::instance(),
            'objectid' => $dashboard->id,
            'other' => ['name' => $dashboard->name] + $other,
        ];
        if (!$dashboard->is_site()) {
            $data['relateduserid'] = $dashboard->ownerid;
        }
        return static::create($data);
    }

    /**
     * Where the dashboard is shown.
     *
     * @return \moodle_url
     */
    public function get_url(): \moodle_url {
        return new \moodle_url('/local/multidash/view.php', ['id' => $this->objectid]);
    }

    /**
     * The table of the dashboards, which no backup holds.
     *
     * @return array
     */
    public static function get_objectid_mapping(): array {
        return ['db' => store::TABLE, 'restore' => \core\event\base::NOT_MAPPED];
    }

    /**
     * Nothing kept in other is an id to map when restoring.
     *
     * @return bool
     */
    public static function get_other_mapping(): bool {
        return false;
    }

    /**
     * What happened, in words, for the description of the event.
     *
     * @param string $action What was done, as a past participle.
     * @return string
     */
    protected function describe(string $action): string {
        $owner = $this->relateduserid ? " of the user with id '{$this->relateduserid}'" : ' of the site';
        return "The user with id '{$this->userid}' {$action} the dashboard '{$this->other['name']}' " .
            "with id '{$this->objectid}'{$owner}.";
    }

    /**
     * The table of the object.
     */
    protected function init(): void {
        $this->data['objecttable'] = store::TABLE;
        $this->data['edulevel'] = self::LEVEL_OTHER;
    }

    /**
     * Every event of a dashboard says what it is called.
     *
     * @throws \coding_exception When it does not.
     */
    protected function validate_data(): void {
        parent::validate_data();
        if (!isset($this->other['name'])) {
            throw new \coding_exception('The name of the dashboard must be set in other.');
        }
    }
}
