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

/**
 * The web services of the lists of dashboards: who may use them and what they answer.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\external\get_dashboards
 * @covers     \local_multidash\external\set_enabled
 * @covers     \local_multidash\external\move_dashboard
 * @covers     \local_multidash\external\duplicate_dashboard
 * @covers     \local_multidash\external\delete_dashboard
 * @covers     \local_multidash\external\list_result
 */
final class dashboards_test extends \advanced_testcase {
    /**
     * Call a web service as the browser does and read its answer.
     *
     * @param string $class The class of the function.
     * @param array $args Its arguments.
     * @return array The rows it answers with.
     */
    private static function call(string $class, array $args): array {
        $result = $class::execute(...$args);
        return external_api::clean_returnvalue($class::execute_returns(), $result)['rows'];
    }

    /**
     * Whoever manages the dashboards of the site lists, disables, copies and deletes them, and each answer is the list as it
     * is after the change.
     */
    public function test_manager_changes_the_site_list(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $first = $dashboards->create_dashboard(['name' => 'First', 'everyone' => true, 'blocks' => 'html']);
        $second = $dashboards->create_dashboard(['name' => 'Second']);

        $rows = self::call(get_dashboards::class, ['site']);
        $this->assertSame(['First', 'Second'], array_column($rows, 'name'));
        $this->assertTrue($rows[0]['everyone']);
        $this->assertSame(1, $rows[0]['blocks']);

        $rows = self::call(set_enabled::class, [$first->id, false]);
        $this->assertFalse($rows[0]['enabled']);

        $rows = self::call(move_dashboard::class, [$second->id, -1]);
        $this->assertSame(['Second', 'First'], array_column($rows, 'name'));

        $rows = self::call(duplicate_dashboard::class, [$first->id]);
        $this->assertCount(3, $rows);

        $rows = self::call(delete_dashboard::class, [$second->id]);
        $this->assertNotContains('Second', array_column($rows, 'name'));
    }

    /**
     * A person who may make dashboards of their own changes only theirs, and never one of the site.
     */
    public function test_person_changes_only_their_own(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:createown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);

        $site = $dashboards->create_dashboard(['everyone' => true]);
        $own = $dashboards->create_dashboard(['name' => 'Mine', 'ownerid' => $person->id]);
        $this->setUser($person);

        $this->assertSame(['Mine'], array_column(self::call(get_dashboards::class, ['own']), 'name'));
        $this->assertCount(2, self::call(duplicate_dashboard::class, [$own->id]));

        $this->expectException(\required_capability_exception::class);
        self::call(delete_dashboard::class, [$site->id]);
    }

    /**
     * A person who may make dashboards of their own never disables, moves, changes or deletes the dashboard of someone else.
     */
    public function test_person_leaves_the_dashboards_of_others_alone(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $other = $generator->create_user();
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:createown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);
        $theirs = $dashboards->create_dashboard(['name' => 'Theirs', 'ownerid' => $other->id]);
        $this->setUser($person);

        $calls = [
            [set_enabled::class, [$theirs->id, false]],
            [move_dashboard::class, [$theirs->id, 1]],
            [duplicate_dashboard::class, [$theirs->id]],
            [delete_dashboard::class, [$theirs->id]],
        ];
        $refused = [];
        foreach ($calls as [$class, $args]) {
            try {
                self::call($class, $args);
            } catch (\required_capability_exception $e) {
                $refused[] = $class;
            }
        }
        $this->assertSame(array_column($calls, 0), $refused);
    }

    /**
     * Whoever reviews every dashboard deletes the one of any person and gets the list of all of them back.
     */
    public function test_reviewer_deletes_any_dashboard(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $reviewer = $generator->create_user();
        $owner = $generator->create_user();
        $role = $generator->create_role();
        assign_capability('local/multidash:viewall', CAP_ALLOW, $role, \context_system::instance()->id, true);
        $generator->role_assign($role, $reviewer->id);
        $theirs = $dashboards->create_dashboard(['name' => 'Theirs', 'ownerid' => $owner->id]);
        $this->setUser($reviewer);

        $this->assertContains('Theirs', array_column(self::call(get_dashboards::class, ['all']), 'name'));
        $rows = self::call(delete_dashboard::class, [$theirs->id, 'all']);
        $this->assertNotContains('Theirs', array_column($rows, 'name'));
    }

    /**
     * Nobody else lists the dashboards of the site.
     */
    public function test_site_list_needs_manage(): void {
        $this->resetAfterTest();
        $this->setUser($this->getDataGenerator()->create_user());

        $this->expectException(\required_capability_exception::class);
        self::call(get_dashboards::class, ['site']);
    }
}
