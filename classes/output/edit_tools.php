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

namespace local_multidash\output;

use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\section;
use local_multidash\dashboard\style;

/**
 * The tools of edit mode that change a dashboard on the dashboard itself: the Design panel, which shows every change on the
 * page as it is made, and the tools of each section (how its columns are split, how wide each one is, its place and removing
 * it), drawn in the sections themselves. On this line of the plugin they are the module local_multidash/edit/index.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class edit_tools {
    /**
     * What the component is given.
     *
     * @param dashboard $dashboard The dashboard.
     * @param section[] $spares The hidden sections the page keeps ready to be added.
     * @return array
     */
    public static function props(dashboard $dashboard, array $spares = []): array {
        $layout = $dashboard->layout;
        $options = [];
        foreach (array_keys(style::PROPERTIES) as $property) {
            $options[$property] = array_map(
                static fn(string $value, string $label): array => ['value' => $value, 'label' => $label],
                array_keys(style::options($property)),
                style::options($property)
            );
        }
        $options['width'] = array_map(static fn(string $value): array => ['value' => $value,
            'label' => get_string('layout_width_' . $value, 'local_multidash')], [...layout::WIDTHS, 'custom']);

        return [
            'id' => $dashboard->id,
            'name' => $dashboard->name,
            'sections' => array_map(static fn(section $section): array => $section->to_array(), $layout->sections),
            'spares' => array_map(static fn(section $section): string => $section->id, $spares),
            'presets' => layout::presets(),
            'limits' => [
                'sections' => layout::MAX_SECTIONS,
                'columns' => section::MAX_COLUMNS,
                'width' => section::MIN_WIDTH,
                'grid' => section::GRID,
                'minpercent' => layout::MIN_PERCENT,
                'maxpercent' => layout::MAX_PERCENT,
            ],
            'design' => [
                'showtitle' => $dashboard->showtitle,
                'showdescription' => $dashboard->showdescription,
                'width' => $layout->width,
                'drawer' => $layout->drawer,
                'surface' => $dashboard->surface,
                'density' => $dashboard->density,
                'accent' => $dashboard->accent,
            ],
            'options' => $options,
            'strings' => page_text::strings(),
        ];
    }

    /**
     * Write what the tools are given, for the module that draws them into the places the page leaves for them.
     *
     * @param dashboard $dashboard The dashboard.
     * @param section[] $spares The hidden sections the page keeps ready to be added.
     * @return string HTML.
     */
    public static function render(dashboard $dashboard, array $spares = []): string {
        global $PAGE;

        $PAGE->requires->js_call_amd('local_multidash/edit/index', 'init', ['[data-region="local_multidash-edittools-props"]']);
        return \html_writer::span('', '', [
            'data-region' => 'local_multidash-edittools-props',
            'data-props' => json_encode(self::props($dashboard, $spares)),
            'hidden' => 'hidden',
        ]);
    }
}
