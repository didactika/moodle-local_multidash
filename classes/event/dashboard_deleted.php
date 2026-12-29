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

/**
 * A dashboard was removed, with its owner or on its own. other['notified'] says whether its owner was sent a notice.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_deleted extends dashboard_event {
    /**
     * What people call the event.
     *
     * @return string
     */
    public static function get_name(): string {
        return get_string('event_dashboard_deleted', 'local_multidash');
    }

    /**
     * What happened.
     *
     * @return string
     */
    public function get_description(): string {
        return $this->describe('deleted');
    }

    /**
     * The list the dashboard was in, since the dashboard itself is gone.
     *
     * @return \moodle_url
     */
    public function get_url(): \moodle_url {
        return new \moodle_url($this->relateduserid ? '/local/multidash/report.php' : '/local/multidash/manage.php');
    }

    /**
     * The kind of change.
     */
    protected function init(): void {
        parent::init();
        $this->data['crud'] = 'd';
    }
}
