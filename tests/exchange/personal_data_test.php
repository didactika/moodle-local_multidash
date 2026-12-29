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

namespace local_multidash\exchange;

use local_multidash\external\get_dashboards;

/**
 * Which lists and dashboards say that their export holds data of people.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\audience\assignment_store
 * @covers     \local_multidash\output\dashboard_list
 */
final class personal_data_test extends \advanced_testcase {
    /**
     * Only a dashboard given to someone by name holds data of people, until that person is deleted.
     */
    public function test_only_people_given_by_name_count(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $dashboards->create_dashboard(['name' => 'Cohort', 'everyone' => true, 'cohorts' => [$generator->create_cohort()->id]]);

        $page = get_dashboards::execute('site');
        $this->assertFalse($page['exportpeople']);
        $this->assertSame([false], array_column($page['rows'], 'people'));

        $person = $generator->create_user(['username' => 'named.person']);
        $named = $dashboards->create_dashboard(['name' => 'Named', 'users' => [$person->id]]);

        $page = get_dashboards::execute('site');
        $this->assertTrue($page['exportpeople']);
        $this->assertSame([false, true], array_column($page['rows'], 'people'));
        $file = (new exporter())->export([$named]);
        $this->assertSame('named.person', $file['dashboards'][0]['audience'][0]['key']);
        $this->assertSame(fullname($person), $file['dashboards'][0]['audience'][0]['label']);

        delete_user($person);

        $this->assertFalse(get_dashboards::execute('site')['exportpeople']);
    }
}
