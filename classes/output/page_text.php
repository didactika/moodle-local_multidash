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

/**
 * The text that the pages of the plugin send to their React components.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class page_text {
    /** @var string[] The strings of Moodle itself that the components also use. */
    private const CORE = [
        'actions' => 'moodle',
        'all' => 'moodle',
        'cancel' => 'moodle',
        'closebuttontitle' => 'moodle',
        'delete' => 'moodle',
        'helpprefix2' => 'moodle',
        'name' => 'moodle',
        'savechanges' => 'moodle',
        'status' => 'moodle',
    ];

    /** @var string[] The icons of Moodle the components draw, by id, so they follow the icons of the theme. */
    private const ICONS = [
        'a/search', 'e/cancel', 'help', 'i/assignroles', 'i/checked', 'i/cohort', 'i/dashboard',
        'i/dragdrop', 'i/export', 'i/import', 'i/info', 'i/invalid', 'i/moremenu', 'i/next', 'i/previous', 'i/reload',
        'i/report', 'i/risk_xss', 'i/user', 'i/users', 'i/valid', 'i/warning', 't/add', 't/angles-left', 't/angles-right',
        't/check', 't/copy', 't/delete', 't/down', 't/download', 't/edit', 't/hide', 't/preview', 't/show', 't/up',
    ];

    /** @var string[] The icons of the plugin the components draw, by id, mapped to the icon font in lib.php. */
    private const OWN_ICONS = ['design'];

    /**
     * Every string of the plugin, in the language of the person, with the places of the values written the way the script
     * fills them.
     *
     * A value that stands alone is written {n} and the fields of an object {name}, so the script has one way to put them
     * in. The few strings of Moodle itself that the components use go in under the same names, with a core_ prefix, and
     * the icons under pix:id, drawn by the theme, those of the plugin under pix:local_multidash/id.
     *
     * @return string[] Texts by name.
     */
    public static function strings(): array {
        global $OUTPUT;

        $strings = get_string_manager()->load_component_strings('local_multidash', current_language());
        foreach (self::CORE as $name => $component) {
            $strings['core_' . $name] = get_string_manager()->get_string($name, $component);
        }
        foreach ($strings as $name => $value) {
            $strings[$name] = preg_replace(['/\{\$a->([a-z_]+)\}/', '/\{\$a\}/'], ['{$1}', '{n}'], $value);
        }
        foreach (self::ICONS as $icon) {
            $strings['pix:' . $icon] = $OUTPUT->pix_icon($icon, '', 'core');
        }
        foreach (self::OWN_ICONS as $icon) {
            $strings['pix:local_multidash/' . $icon] = $OUTPUT->pix_icon($icon, '', 'local_multidash');
        }
        return $strings;
    }
}
