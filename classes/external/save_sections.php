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
use local_multidash\dashboard\manager;
use local_multidash\dashboard\section;
use local_multidash\dashboard\store;

/**
 * Web service: lay a dashboard out again, with its sections from top to bottom and the widths of their columns. The blocks of
 * a column or a section that is gone move to one that is left.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class save_sections extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'id' => new external_value(PARAM_INT, 'Id of the dashboard'),
            'sections' => new external_multiple_structure(self::section(), 'The sections from top to bottom'),
        ]);
    }

    /**
     * Keep the sections.
     *
     * @param int $id Id of the dashboard.
     * @param array $sections The sections, each with id (empty for a new one), widths and keepgaps.
     * @return array The sections as they were kept, with the ids of the new ones.
     */
    public static function execute(int $id, array $sections): array {
        ['id' => $id, 'sections' => $sections] = self::validate_parameters(
            self::execute_parameters(),
            ['id' => $id, 'sections' => $sections]
        );
        $context = \context_system::instance();
        self::validate_context($context);
        $dashboard = (new store())->get($id);
        require_capability(access::editing_capability($dashboard), $context);
        access::require_edit($dashboard);
        $dashboard = manager::instance()->set_sections($dashboard, $sections);

        return ['sections' => array_map(static fn(section $section): array => $section->to_array(), $dashboard->layout->sections)];
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        return new external_single_structure([
            'sections' => new external_multiple_structure(self::section(), 'The sections as they were kept'),
        ]);
    }

    /**
     * One section.
     *
     * @return external_single_structure
     */
    private static function section(): external_single_structure {
        return new external_single_structure([
            'id' => new external_value(PARAM_ALPHANUM, 'Id of the section; empty for a new one', VALUE_DEFAULT, ''),
            'widths' => new external_multiple_structure(
                new external_value(PARAM_INT, 'Width of a column on a grid of 12'),
                'The widths of its columns, from left to right'
            ),
            'keepgaps' => new external_value(PARAM_BOOL, 'Whether an empty column keeps its room', VALUE_DEFAULT, false),
        ]);
    }
}
