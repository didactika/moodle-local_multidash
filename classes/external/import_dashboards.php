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
use core_external\external_multiple_structure;
use core_external\external_single_structure;
use core_external\external_value;
use local_multidash\access;
use local_multidash\dashboard\dashboard;
use local_multidash\exchange\importer;

/**
 * Web service: the last step of importing dashboards. The file the person uploaded is read again from their draft area,
 * and the dashboards chosen are created with the targets chosen in place of the ones this site does not have.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class import_dashboards extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'scope' => new external_value(PARAM_ALPHA, 'Where the dashboards go: site or own'),
            'draftid' => new external_value(PARAM_INT, 'The draft area of the file'),
            'include' => new external_multiple_structure(
                new external_value(PARAM_INT, 'The place in the file of a dashboard to create')
            ),
            'replacements' => new external_multiple_structure(new external_single_structure([
                'ref' => new external_value(PARAM_INT, 'A target of the file this site does not have'),
                'id' => new external_value(PARAM_INT, 'The target that replaces it, or 0 to leave it out'),
            ]), 'Targets chosen in place of the missing ones', VALUE_DEFAULT, []),
            'enable' => new external_value(PARAM_BOOL, 'Whether dashboards of the site are turned on now', VALUE_DEFAULT, false),
        ]);
    }

    /**
     * Import the dashboards.
     *
     * @param string $scope Where they go.
     * @param int $draftid The draft area of the file.
     * @param int[] $include The places in the file of the dashboards to create.
     * @param array[] $replacements Each with ref and id.
     * @param bool $enable Whether dashboards of the site are turned on at once.
     * @return array The rows of the list and the names of the new dashboards.
     */
    public static function execute(
        string $scope,
        int $draftid,
        array $include,
        array $replacements = [],
        bool $enable = false
    ): array {
        $params = self::validate_parameters(self::execute_parameters(), [
            'scope' => $scope, 'draftid' => $draftid, 'include' => $include, 'replacements' => $replacements, 'enable' => $enable,
        ]);
        $context = \context_system::instance();
        self::validate_context($context);
        $scope = access::clean_scope($params['scope']);
        require_capability('local/multidash:import', $context);
        require_capability(access::scope_capability($scope), $context);
        access::require_import($scope);

        $chosen = [];
        foreach ($params['replacements'] as $replacement) {
            $chosen[(int) $replacement['ref']] = (int) $replacement['id'];
        }
        $created = importer::from_draft($params['draftid'], $scope)->import(
            array_map('intval', $params['include']),
            $chosen,
            $params['enable']
        );
        return list_result::for_scope($scope) + [
            'created' => array_map(static fn(dashboard $dashboard): string => $dashboard->display_name(), $created),
        ];
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        $structure = list_result::structure();
        $structure->keys['created'] = new external_multiple_structure(
            new external_value(PARAM_TEXT, 'The name of a new dashboard'),
            'The dashboards created, in their order'
        );
        return $structure;
    }
}
