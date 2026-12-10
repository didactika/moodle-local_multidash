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

/**
 * Web service: the dashboards of the site, or the ones the person made.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class get_dashboards extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'scope' => new external_value(PARAM_ALPHA, 'site for the dashboards of the site, own for the ones the person made, ' .
                'all for every dashboard'),
            'search' => new external_value(PARAM_TEXT, 'For every dashboard: the text searched for in the name, the ' .
                'description or the name of the owner', VALUE_DEFAULT, ''),
            'filter' => new external_value(PARAM_ALPHA, 'For every dashboard: site, own, or empty for both', VALUE_DEFAULT, ''),
            'page' => new external_value(PARAM_INT, 'For every dashboard: the page, counted from 0', VALUE_DEFAULT, 0),
            'perpage' => new external_value(
                PARAM_INT,
                'For every dashboard: the size of the page, 12, 24, 48 or 96',
                VALUE_DEFAULT,
                0
            ),
        ]);
    }

    /**
     * List the dashboards: the whole list of the site or of the person's own, or a page of every dashboard, which is
     * searched, filtered and paged by the server.
     *
     * @param string $scope The list asked for.
     * @param string $search For every dashboard, the text searched for.
     * @param string $filter For every dashboard, site, own or empty.
     * @param int $page For every dashboard, the page.
     * @param int $perpage For every dashboard, the size of the page.
     * @return array The rows of the list.
     */
    public static function execute(
        string $scope,
        string $search = '',
        string $filter = '',
        int $page = 0,
        int $perpage = 0
    ): array {
        $params = self::validate_parameters(self::execute_parameters(), ['scope' => $scope, 'search' => $search,
            'filter' => $filter, 'page' => $page, 'perpage' => $perpage]);
        $context = \context_system::instance();
        self::validate_context($context);
        $scope = access::clean_scope($params['scope']);
        require_capability(access::scope_capability($scope), $context);

        if ($scope === access::SCOPE_ALL) {
            return list_result::page($params['search'], $params['filter'], $params['page'], $params['perpage']);
        }
        return list_result::for_scope($scope);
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
