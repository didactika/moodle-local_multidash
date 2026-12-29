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
use local_multidash\output\dashboard_list;

/**
 * What every web service of the lists answers: a page of the list after what was asked, with the list it belongs to. A change
 * answers with the first page of its list, which the page draws when it is the page it shows, without asking again.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class list_result {
    /**
     * The first page of a list, with the size the list starts with and before any search: what a change answers with.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @return array The answer of the web service.
     */
    public static function for_scope(string $scope): array {
        return self::page($scope, '', '', 0, 0);
    }

    /**
     * A page of a list, searched and filtered.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @param string $search The words searched for.
     * @param string $filter One of the filters of the list, or an empty text for every dashboard.
     * @param int $page The page, counted from 0.
     * @param int $perpage The size of the page.
     * @return array The answer of the web service.
     */
    public static function page(string $scope, string $search, string $filter, int $page, int $perpage): array {
        global $USER;

        return (new dashboard_list())->page($scope, (int) $USER->id, $search, $filter, $page, $perpage) + ['scope' => $scope];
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
                'others' => new external_value(PARAM_BOOL, 'Whether it is the personal dashboard of someone else, in the list ' .
                    'of every dashboard'),
                'notifiable' => new external_value(PARAM_BOOL, 'Whether its owner can be told that it is deleted'),
                'people' => new external_value(PARAM_BOOL, 'Whether its export holds data of people'),
            ]), 'The dashboards of the page, in their order'),
            'total' => new external_value(PARAM_INT, 'How many dashboards match the search and the filter'),
            'page' => new external_value(PARAM_INT, 'The page of the rows, counted from 0'),
            'counts' => new external_multiple_structure(new external_single_structure([
                'filter' => new external_value(PARAM_ALPHA, 'A filter of the list, or empty for every dashboard'),
                'count' => new external_value(PARAM_INT, 'How many dashboards match the search with that filter'),
            ]), 'How many dashboards match each filter'),
            'exportable' => new external_value(PARAM_BOOL, 'Whether the list has a dashboard the person may download'),
            'exportpeople' => new external_value(PARAM_BOOL, 'Whether the export of the whole list holds data of people'),
            'scope' => new external_value(PARAM_ALPHA, 'The list of the page: site, own or all'),
        ]);
    }
}
