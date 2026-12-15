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
use local_multidash\dashboard\style;

/**
 * Web service: the design of a dashboard, besides its sections: whether the page shows the title and the description, the
 * width of the page, the block drawer, how the blocks are framed, how close they sit and the colour that marks it. A value
 * that does not exist takes the one of a new dashboard.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class save_design extends external_api {
    /**
     * What the function is given.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'id' => new external_value(PARAM_INT, 'Id of the dashboard'),
            'showtitle' => new external_value(PARAM_BOOL, 'Whether the page shows the name as its title'),
            'showdescription' => new external_value(PARAM_BOOL, 'Whether the page shows the description'),
            'width' => new external_value(PARAM_ALPHANUM, 'How wide the page is: full, limited or a share of it in percent'),
            'drawer' => new external_value(PARAM_BOOL, 'Whether the page has the block drawer'),
            'surface' => new external_value(PARAM_ALPHA, 'How the blocks are framed'),
            'density' => new external_value(PARAM_ALPHA, 'How close the blocks sit'),
            'accent' => new external_value(PARAM_TEXT, 'The colour that marks the dashboard: a name, var:--property or #rrggbb'),
        ]);
    }

    /**
     * Keep the design.
     *
     * @param int $id Id of the dashboard.
     * @param bool $showtitle Whether the page shows the name as its title.
     * @param bool $showdescription Whether the page shows the description.
     * @param string $width How wide the page is.
     * @param bool $drawer Whether the page has the block drawer.
     * @param string $surface How the blocks are framed.
     * @param string $density How close the blocks sit.
     * @param string $accent The colour that marks the dashboard.
     * @return array The design as it was kept.
     */
    public static function execute(
        int $id,
        bool $showtitle,
        bool $showdescription,
        string $width,
        bool $drawer,
        string $surface,
        string $density,
        string $accent
    ): array {
        $params = self::validate_parameters(self::execute_parameters(), [
            'id' => $id, 'showtitle' => $showtitle, 'showdescription' => $showdescription, 'width' => $width,
            'drawer' => $drawer, 'surface' => $surface, 'density' => $density,
            'accent' => $accent,
        ]);
        $context = \context_system::instance();
        self::validate_context($context);
        $dashboard = (new store())->get($params['id']);
        require_capability(access::editing_capability($dashboard), $context);
        access::require_edit($dashboard);
        $changes = (object) $dashboard->layout->with_page($params['drawer'], $params['width'])->to_record();
        foreach (array_keys(style::PROPERTIES) as $property) {
            $changes->$property = style::clean($property, $params[$property]);
        }
        $changes->showtitle = $params['showtitle'];
        $changes->showdescription = $params['showdescription'];
        $dashboard = manager::instance()->update($dashboard, $changes);

        return [
            'showtitle' => $dashboard->showtitle,
            'showdescription' => $dashboard->showdescription,
            'width' => $dashboard->layout->width,
            'drawer' => $dashboard->layout->drawer,
            'surface' => $dashboard->surface,
            'density' => $dashboard->density,
            'accent' => $dashboard->accent,
        ];
    }

    /**
     * What the function answers.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        return new external_single_structure([
            'showtitle' => new external_value(PARAM_BOOL, 'Whether the page shows the name as its title'),
            'showdescription' => new external_value(PARAM_BOOL, 'Whether the page shows the description'),
            'width' => new external_value(PARAM_ALPHANUM, 'How wide the page is'),
            'drawer' => new external_value(PARAM_BOOL, 'Whether the page has the block drawer'),
            'surface' => new external_value(PARAM_ALPHA, 'How the blocks are framed'),
            'density' => new external_value(PARAM_ALPHA, 'How close the blocks sit'),
            'accent' => new external_value(PARAM_TEXT, 'The colour that marks the dashboard'),
        ]);
    }
}
