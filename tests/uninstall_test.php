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

namespace local_multidash;

use local_multidash\dashboard\block_pages;

/**
 * Uninstalling the plugin leaves nothing of it in the tables of Moodle.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     ::xmldb_local_multidash_uninstall
 */
final class uninstall_test extends \advanced_testcase {
    /**
     * The blocks of every dashboard, of the site and of each person, and the preferences of the plugin are removed; the
     * blocks of the dashboard of Moodle and the other preferences stay.
     */
    public function test_uninstall_removes_blocks_and_preferences(): void {
        global $CFG, $DB;
        require_once($CFG->dirroot . '/local/multidash/db/uninstall.php');

        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $dashboards->create_dashboard(['blocks' => 'html,calendar_month']);
        $dashboards->create_dashboard(['ownerid' => $person->id, 'blocks' => 'html']);
        foreach ([preferences::CURRENT, preferences::REMEMBER, preferences::COLLAPSED, 'example_other'] as $name) {
            set_user_preference($name, '1', $person->id);
        }
        $ours = 'pagetypepattern = :pagetype AND ' . $DB->sql_like('subpagepattern', ':subpage');
        $params = ['pagetype' => block_pages::PAGETYPE, 'subpage' => 'mdash-%'];
        $moodle = $DB->count_records_select('block_instances', 'pagetypepattern = :pagetype AND NOT (' .
            $DB->sql_like('subpagepattern', ':subpage') . ')', $params);
        $this->assertSame(3, $DB->count_records_select('block_instances', $ours, $params));

        $this->assertTrue(xmldb_local_multidash_uninstall());

        $this->assertSame(0, $DB->count_records_select('block_instances', $ours, $params));
        $this->assertSame($moodle, $DB->count_records_select('block_instances', 'pagetypepattern = :pagetype AND NOT (' .
            $DB->sql_like('subpagepattern', ':subpage') . ')', $params));
        $left = $DB->get_fieldset_select('user_preferences', 'name', 'userid = :userid', ['userid' => $person->id]);
        $this->assertContains('example_other', $left);
        foreach ([preferences::CURRENT, preferences::REMEMBER, preferences::COLLAPSED] as $name) {
            $this->assertNotContains($name, $left);
        }
    }
}
