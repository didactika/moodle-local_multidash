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
 * A dashboard was changed: its settings, its layout, who gets it or whether it is enabled.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_updated extends dashboard_event {
    /**
     * What people call the event.
     *
     * @return string
     */
    public static function get_name(): string {
        return get_string('event_dashboard_updated', 'local_multidash');
    }

    /**
     * What happened.
     *
     * @return string
     */
    public function get_description(): string {
        return $this->describe('updated');
    }

    /**
     * The kind of change.
     */
    protected function init(): void {
        parent::init();
        $this->data['crud'] = 'u';
    }
}
