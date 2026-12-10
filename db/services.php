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
 * Web services of the plugin, which the lists of dashboards and the menu of a dashboard call from the page.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$functions = [
    'local_multidash_get_dashboards' => [
        'classname' => \local_multidash\external\get_dashboards::class,
        'description' => 'The dashboards of the site, or the ones the person made.',
        'type' => 'read',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown, local/multidash:viewothers',
    ],
    'local_multidash_set_enabled' => [
        'classname' => \local_multidash\external\set_enabled::class,
        'description' => 'Enable or disable a dashboard.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite',
    ],
    'local_multidash_move_dashboard' => [
        'classname' => \local_multidash\external\move_dashboard::class,
        'description' => 'Move a dashboard one place up or down in its list.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown',
    ],
    'local_multidash_duplicate_dashboard' => [
        'classname' => \local_multidash\external\duplicate_dashboard::class,
        'description' => 'Copy a dashboard, with its blocks, into the list it is in.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown',
    ],
    'local_multidash_delete_dashboard' => [
        'classname' => \local_multidash\external\delete_dashboard::class,
        'description' => 'Remove a dashboard, with its blocks.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown, local/multidash:viewothers',
    ],
    'local_multidash_save_sections' => [
        'classname' => \local_multidash\external\save_sections::class,
        'description' => 'Lay a dashboard out again: its sections and the widths of their columns.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown',
    ],
    'local_multidash_save_design' => [
        'classname' => \local_multidash\external\save_design::class,
        'description' => 'Change the design of a dashboard: page width, block drawer, frame, spacing and colour.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:managesite, local/multidash:manageown',
    ],
    'local_multidash_import_dashboards' => [
        'classname' => \local_multidash\external\import_dashboards::class,
        'description' => 'Create the dashboards of a file another site exported, with the choices made when it was reviewed.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:import, local/multidash:managesite, local/multidash:manageown',
    ],
    'local_multidash_set_remember' => [
        'classname' => \local_multidash\external\set_remember::class,
        'description' => 'Whether the dashboard the person chooses opens again the next time they come back.',
        'type' => 'write',
        'ajax' => true,
        'capabilities' => 'local/multidash:view',
    ],
];
