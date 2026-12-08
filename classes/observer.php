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

namespace local_multidash;

use local_multidash\audience\assignment_store;
use local_multidash\dashboard\manager;

/**
 * Keeps the dashboards in step with Moodle: a role, a cohort or a person that is removed no longer gets dashboards, and
 * the dashboards a removed person made go with them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class observer {
    /**
     * A role was removed.
     *
     * @param \core\event\role_deleted $event The event.
     */
    public static function role_deleted(\core\event\role_deleted $event): void {
        (new assignment_store())->delete_target(\local_multidash\audience\type\role::NAME, (int) $event->objectid);
    }

    /**
     * A cohort was removed.
     *
     * @param \core\event\cohort_deleted $event The event.
     */
    public static function cohort_deleted(\core\event\cohort_deleted $event): void {
        (new assignment_store())->delete_target(\local_multidash\audience\type\cohort::NAME, (int) $event->objectid);
    }

    /**
     * A person was removed.
     *
     * @param \core\event\user_deleted $event The event.
     */
    public static function user_deleted(\core\event\user_deleted $event): void {
        (new assignment_store())->delete_target(\local_multidash\audience\type\user::NAME, (int) $event->objectid);
        manager::instance()->delete_owned_by((int) $event->objectid);
    }
}
