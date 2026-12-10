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
 * What happens when the plugin is uninstalled.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Remove what the plugin leaves outside its own tables: the blocks of every dashboard, of the site and of each person, which
 * Moodle keeps in its own tables, and the preferences of each person. The dashboard of Moodle itself keeps its blocks.
 *
 * @return bool
 */
function xmldb_local_multidash_uninstall(): bool {
    global $CFG, $DB;
    require_once($CFG->libdir . '/blocklib.php');

    $where = 'pagetypepattern = :pagetype AND ' . $DB->sql_like('subpagepattern', ':subpage');
    $params = [
        'pagetype' => \local_multidash\dashboard\block_pages::PAGETYPE,
        'subpage' => $DB->sql_like_escape(\local_multidash\dashboard\dashboard::SUBPAGE_PREFIX) . '%',
    ];
    $ids = $DB->get_fieldset_select('block_instances', 'id', $where, $params);
    // Moodle removes each block with its context, its files and its permissions; a few at a time keeps the lists short.
    foreach (array_chunk($ids, 500) as $chunk) {
        blocks_delete_instances($chunk);
    }

    $DB->delete_records_list('user_preferences', 'name', [
        \local_multidash\preferences::CURRENT,
        \local_multidash\preferences::REMEMBER,
        \local_multidash\preferences::COLLAPSED,
    ]);
    return true;
}
