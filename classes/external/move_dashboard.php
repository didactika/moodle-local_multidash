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

namespace local_multidash\external;

use core_external\external_api;
use core_external\external_function_parameters;
use core_external\external_single_structure;
use core_external\external_value;
use local_multidash\access;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * Web service: move a dashboard up or down in its list by as many places as asked.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class move_dashboard extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'id' => new external_value(PARAM_INT, 'Id of the dashboard'),
            'direction' => new external_value(PARAM_INT, 'How many places: negative to move it up, positive to move it down'),
        ]);
    }

    /**
     * Move the dashboard.
     *
     * @param int $id Id of the dashboard.
     * @param int $direction How many places: negative to move it up, positive to move it down.
     * @return array The rows of its list.
     */
    public static function execute(int $id, int $direction): array {
        ['id' => $id, 'direction' => $direction] = self::validate_parameters(
            self::execute_parameters(),
            ['id' => $id, 'direction' => $direction]
        );
        $context = \context_system::instance();
        self::validate_context($context);
        $dashboard = (new store())->get($id);
        require_capability(access::editing_capability($dashboard), $context);
        access::require_order($dashboard);
        manager::instance()->move($dashboard, $direction);

        return list_result::for_scope(access::scope_of($dashboard));
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        return list_result::structure();
    }
}
