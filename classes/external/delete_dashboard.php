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
 * Web service: remove a dashboard, with its blocks.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class delete_dashboard extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'id' => new external_value(PARAM_INT, 'Id of the dashboard'),
            'scope' => new external_value(PARAM_ALPHA, 'The list to answer with: site, own or all; the list of the dashboard ' .
                'when empty', VALUE_DEFAULT, ''),
            'notify' => new external_value(PARAM_BOOL, 'Whether the owner is told, which applies only to the personal ' .
                'dashboard of someone else', VALUE_DEFAULT, false),
        ]);
    }

    /**
     * Remove the dashboard.
     *
     * @param int $id Id of the dashboard.
     * @param string $scope The list to answer with.
     * @param bool $notify Whether the owner of a personal dashboard of someone else is told.
     * @return array The rows of the list, and whether a notice that was asked for could not be sent.
     */
    public static function execute(int $id, string $scope = '', bool $notify = false): array {
        ['id' => $id, 'scope' => $scope, 'notify' => $notify] = self::validate_parameters(self::execute_parameters(), [
            'id' => $id, 'scope' => $scope, 'notify' => $notify]);
        $context = \context_system::instance();
        self::validate_context($context);
        $dashboard = (new store())->get($id);
        require_capability(access::deleting_capability($dashboard), $context);
        access::require_delete($dashboard);
        $answer = access::clean_scope($scope) === access::SCOPE_ALL ? access::SCOPE_ALL : access::scope_of($dashboard);
        $sent = manager::instance()->delete($dashboard, $notify);

        return list_result::for_scope($answer) + ['noticefailed' => $sent === false];
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        $structure = list_result::structure();
        $structure->keys['noticefailed'] = new external_value(PARAM_BOOL, 'Whether the owner was to be told and the notice ' .
            'could not be sent');
        return $structure;
    }
}
