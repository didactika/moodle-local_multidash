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

/**
 * Callbacks of local_multidash.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * The user preferences of the plugin: the dashboard a person chose, whether it is remembered and the sections they folded,
 * the last two only while the site has those features on.
 *
 * @return array[] The preferences, by name.
 */
function local_multidash_user_preferences(): array {
    return \local_multidash\preferences::definitions();
}

/**
 * The icons of the plugin in the icon font of Moodle: the brush of the Design panel, which Moodle no longer has among its own.
 *
 * @return string[] The class of each icon in the font, by its name.
 */
function local_multidash_get_fontawesome_icon_map(): array {
    return ['local_multidash:design' => 'fa-paintbrush'];
}
