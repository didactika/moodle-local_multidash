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
 * The places of the plugin in the administration of the site: the dashboards of the site, the report of every dashboard and
 * the settings.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$ADMIN->add('appearance', new admin_category('local_multidash_category', get_string('pluginname', 'local_multidash')));

$ADMIN->add('local_multidash_category', new admin_externalpage(
    'local_multidash_manage',
    get_string('manage_title', 'local_multidash'),
    new moodle_url('/local/multidash/manage.php'),
    'local/multidash:managesite'
));

$ADMIN->add('local_multidash_category', new admin_externalpage(
    'local_multidash_report',
    get_string('report_title', 'local_multidash'),
    new moodle_url('/local/multidash/report.php'),
    'local/multidash:viewothers'
));

if ($hassiteconfig) {
    $settings = new admin_settingpage('local_multidash_settings', get_string('settings', 'local_multidash'));

    if ($ADMIN->fulltree) {
        $settings->add(new admin_setting_configcheckbox(
            'local_multidash/replacedashboard',
            get_string('setting_replacedashboard', 'local_multidash'),
            get_string('setting_replacedashboard_desc', 'local_multidash'),
            1
        ));
        $settings->add(new admin_setting_configcheckbox(
            'local_multidash/remembercurrent',
            get_string('setting_remembercurrent', 'local_multidash'),
            get_string('setting_remembercurrent_desc', 'local_multidash'),
            1
        ));
        $settings->add(new admin_setting_configcheckbox(
            'local_multidash/collapsiblesections',
            get_string('setting_collapsiblesections', 'local_multidash'),
            get_string('setting_collapsiblesections_desc', 'local_multidash'),
            0
        ));
    }

    $ADMIN->add('local_multidash_category', $settings);
}
