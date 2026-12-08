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

use core_external\external_multiple_structure;
use core_external\external_single_structure;
use core_external\external_value;
use local_multidash\access;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;
use local_multidash\output\dashboard_list;

/**
 * What every web service of the lists answers: the rows of the list after what was asked, so the page draws the list
 * again without asking twice.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class list_result {
    /**
     * The rows of a list.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @return array The answer of the web service.
     */
    public static function for_scope(string $scope): array {
        global $USER;

        return ['rows' => (new dashboard_list())->rows($scope, (int) $USER->id)];
    }

    /**
     * Check that the person may open a list, and the list it is.
     *
     * @param string $scope The list asked for.
     * @return string One of the scopes of {@see access}.
     */
    public static function require_scope(string $scope): string {
        $context = \context_system::instance();
        \core_external\external_api::validate_context($context);
        $scope = access::clean_scope($scope);
        require_capability(access::scope_capability($scope), $context);
        return $scope;
    }

    /**
     * A dashboard the person may change, after checking that they may.
     *
     * @param int $id Id of the dashboard.
     * @return dashboard
     */
    public static function editable(int $id): dashboard {
        $context = \context_system::instance();
        \core_external\external_api::validate_context($context);
        $dashboard = (new store())->get($id);
        require_capability(access::editing_capability($dashboard), $context);
        access::require_edit($dashboard);
        return $dashboard;
    }

    /**
     * A dashboard the person may enable, disable or move, after checking that they may.
     *
     * @param int $id Id of the dashboard.
     * @return dashboard
     */
    public static function orderable(int $id): dashboard {
        $context = \context_system::instance();
        \core_external\external_api::validate_context($context);
        $dashboard = (new store())->get($id);
        require_capability(access::editing_capability($dashboard), $context);
        if (!access::can_order($dashboard)) {
            access::require_edit($dashboard);
        }
        return $dashboard;
    }

    /**
     * A dashboard the person may delete, after checking that they may.
     *
     * @param int $id Id of the dashboard.
     * @return dashboard
     */
    public static function deletable(int $id): dashboard {
        $context = \context_system::instance();
        \core_external\external_api::validate_context($context);
        $dashboard = (new store())->get($id);
        if (!access::can_delete($dashboard)) {
            throw new \required_capability_exception($context, access::editing_capability($dashboard), 'nopermissions', '');
        }
        return $dashboard;
    }

    /**
     * The shape of the answer.
     *
     * @return external_single_structure
     */
    public static function structure(): external_single_structure {
        return new external_single_structure([
            'rows' => new external_multiple_structure(new external_single_structure([
                'id' => new external_value(PARAM_INT, 'Id of the dashboard'),
                'name' => new external_value(PARAM_RAW, 'Name, ready to be shown'),
                'description' => new external_value(PARAM_RAW, 'What it is for, ready to be shown'),
                'layoutlabel' => new external_value(PARAM_TEXT, 'Its layout in a few words'),
                'enabled' => new external_value(PARAM_BOOL, 'Whether people can use it'),
                'standard' => new external_value(PARAM_BOOL, 'Whether it is the dashboard of Moodle itself'),
                'site' => new external_value(PARAM_BOOL, 'Whether it is a dashboard of the site'),
                'owner' => new external_value(PARAM_TEXT, 'The person it belongs to, in the list of every dashboard'),
                'blocks' => new external_value(PARAM_INT, 'How many blocks it has'),
                'everyone' => new external_value(PARAM_BOOL, 'Whether everyone can see it'),
                'audience' => new external_multiple_structure(new external_single_structure([
                    'type' => new external_value(PARAM_ALPHANUMEXT, 'The kind of audience, such as role, cohort or user'),
                    'typelabel' => new external_value(PARAM_TEXT, 'What people call the kind of audience'),
                    'label' => new external_value(PARAM_RAW, 'Name of the role, the cohort, the person...'),
                ]), 'The first rules of who can see it, when it is not everyone'),
                'audiencemore' => new external_value(PARAM_INT, 'How many more rules there are than the ones named'),
                'modified' => new external_value(PARAM_TEXT, 'When it was last changed'),
                'canedit' => new external_value(PARAM_BOOL, 'Whether the person may change it'),
                'candelete' => new external_value(PARAM_BOOL, 'Whether the person may delete it'),
                'cantoggle' => new external_value(PARAM_BOOL, 'Whether the person may enable or disable it'),
                'canduplicate' => new external_value(PARAM_BOOL, 'Whether it can be copied'),
                'canassign' => new external_value(PARAM_BOOL, 'Whether the person may choose who can see it'),
                'viewurl' => new external_value(PARAM_URL, 'Where it is shown'),
                'editurl' => new external_value(PARAM_URL, 'Where it is changed, empty when the person may not'),
                'audienceurl' => new external_value(PARAM_URL, 'Where who can see it is chosen, for a dashboard of the site'),
            ]), 'The dashboards of the list, in their order'),
        ]);
    }
}
