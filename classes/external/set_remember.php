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
use local_multidash\audience\resolver;
use local_multidash\preferences;

/**
 * Web service: whether the dashboard the person chooses opens again the next time they come back. The switch of the menu
 * of a dashboard calls it, so it saves without leaving the page; it keeps the dashboard in use now as the one remembered,
 * or forgets it, which the preference of Moodle alone would not.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class set_remember extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'remember' => new external_value(PARAM_BOOL, 'Whether to open the dashboard chosen again next time'),
        ]);
    }

    /**
     * Turn remembering on or off for the person.
     *
     * @param bool $remember Whether to remember the dashboard chosen.
     * @return array Whether it is remembered now.
     */
    public static function execute(bool $remember): array {
        global $USER;

        ['remember' => $remember] = self::validate_parameters(self::execute_parameters(), ['remember' => $remember]);
        $context = \context_system::instance();
        self::validate_context($context);
        require_capability('local/multidash:view', $context);
        if (!preferences::site_remembers()) {
            throw new \invalid_parameter_exception('The site does not remember the dashboard chosen.');
        }
        (new resolver())->remember((int) $USER->id, $remember);

        return ['remember' => preferences::remembers((int) $USER->id)];
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        return new external_single_structure([
            'remember' => new external_value(PARAM_BOOL, 'Whether the dashboard chosen opens again next time'),
        ]);
    }
}
