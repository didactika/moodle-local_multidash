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
        assign_capability('local/multidash:manageown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);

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
        assign_capability('local/multidash:manageown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);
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
     * Whoever sees the dashboards of others only looks at them: deleting the personal dashboard of someone else also takes
     * managing the dashboards of the site, and then the list of all of them comes back.
     */
    public function test_seeing_others_deletes_nothing_without_managing_the_site(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $reviewer = $generator->create_user();
        $owner = $generator->create_user();
        $role = $generator->create_role();
        $system = \context_system::instance();
        assign_capability('local/multidash:viewothers', CAP_ALLOW, $role, $system->id, true);
        $generator->role_assign($role, $reviewer->id);
        $site = $dashboards->create_dashboard(['name' => 'Site']);
        $theirs = $dashboards->create_dashboard(['name' => 'Theirs', 'ownerid' => $owner->id]);
        $this->setUser($reviewer);

        $rows = array_column(self::call(get_dashboards::class, ['all']), null, 'name');
        $this->assertArrayHasKey('Site', $rows);
        $this->assertFalse($rows['Theirs']['candelete']);
        $this->assertFalse($rows['Theirs']['canduplicate']);
        $this->assertFalse($rows['Site']['candelete']);
        $this->assertFalse($rows['Site']['canduplicate']);
        foreach ([$theirs, $site] as $dashboard) {
            try {
                self::call(delete_dashboard::class, [$dashboard->id, 'all']);
                $this->fail('Seeing the dashboards of others deleted ' . $dashboard->name);
            } catch (\required_capability_exception $e) {
                $this->assertStringContainsString(get_capability_string('local/multidash:managesite'), $e->getMessage());
            }
        }

        assign_capability('local/multidash:managesite', CAP_ALLOW, $role, $system->id, true);
        accesslib_clear_all_caches_for_unit_testing();
        $rows = array_column(self::call(get_dashboards::class, ['all']), null, 'name');
        $this->assertTrue($rows['Theirs']['candelete']);
        $this->assertFalse($rows['Theirs']['canduplicate']);
        $rows = self::call(delete_dashboard::class, [$theirs->id, 'all']);
        $this->assertNotContains('Theirs', array_column($rows, 'name'));
    }

    /**
     * Whoever manages the dashboards of the site never deletes the personal dashboard of someone else they cannot see.
     */
    public function test_managing_the_site_leaves_personal_dashboards_alone(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $designer = $generator->create_user();
        $owner = $generator->create_user();
        $role = $generator->create_role();
        assign_capability('local/multidash:managesite', CAP_ALLOW, $role, \context_system::instance()->id, true);
        $generator->role_assign($role, $designer->id);
        $theirs = $dashboards->create_dashboard(['name' => 'Theirs', 'ownerid' => $owner->id]);
        $this->setUser($designer);

        $this->expectException(\required_capability_exception::class);
        $this->expectExceptionMessage(get_capability_string('local/multidash:viewothers'));
        self::call(delete_dashboard::class, [$theirs->id, 'all']);
    }

    /**
     * A dashboard of one's own is always enabled: it has no switch in its list, and the web service refuses to disable it.
     */
    public function test_own_dashboard_is_always_enabled(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:manageown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);
        $own = $dashboards->create_dashboard(['name' => 'Mine', 'ownerid' => $person->id]);
        $this->setUser($person);

        $rows = self::call(get_dashboards::class, ['own']);
        $this->assertFalse($rows[0]['cantoggle']);
        $this->assertTrue($rows[0]['canduplicate']);

        $this->expectException(\invalid_parameter_exception::class);
        self::call(set_enabled::class, [$own->id, false]);
    }

    /**
     * Every answer names the list its page belongs to, so the page draws the first page a change answers with only in that
     * list: a change made in the list of every dashboard answers with the list of the dashboard, unless it was deleted there.
     */
    public function test_answers_name_their_list(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $site = $dashboards->create_dashboard(['name' => 'Site']);
        $own = $dashboards->create_dashboard(['name' => 'Mine', 'ownerid' => get_admin()->id]);
        $answer = static fn(string $class, array $args): string => external_api::clean_returnvalue(
            $class::execute_returns(),
            $class::execute(...$args)
        )['scope'];

        $this->assertSame('all', $answer(get_dashboards::class, ['all']));
        $this->assertSame('site', $answer(get_dashboards::class, ['site']));
        $this->assertSame('site', $answer(set_enabled::class, [$site->id, false]));
        $this->assertSame('own', $answer(duplicate_dashboard::class, [$own->id]));
        $this->assertSame('all', $answer(delete_dashboard::class, [$own->id, 'all']));
        $this->assertSame('site', $answer(delete_dashboard::class, [$site->id]));
    }

    /**
     * The list of every dashboard is searched, filtered and paged by the server, which never answers with more than a page.
     */
    public function test_every_dashboard_is_paged(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $this->setAdminUser();
        $dashboards->create_dashboard(['name' => 'Example site one']);
        $dashboards->create_dashboard(['name' => 'Example site two', 'description' => 'For the example tutors']);
        $owner = $generator->create_user(['firstname' => 'Example', 'lastname' => 'Owner']);
        for ($i = 1; $i <= 13; $i++) {
            $dashboards->create_dashboard(['name' => "Own $i", 'ownerid' => $owner->id]);
        }
        $page = static fn(array $args): array => external_api::clean_returnvalue(
            get_dashboards::execute_returns(),
            get_dashboards::execute(...$args)
        );

        $first = $page(['all', '', '', 0, 12]);
        $this->assertCount(12, $first['rows']);
        $this->assertSame(15, $first['total']);
        $this->assertSame(['Example site one', 'Example site two'], array_slice(array_column($first['rows'], 'name'), 0, 2));
        $this->assertSame(['' => 15, 'site' => 2, 'own' => 13], array_column($first['counts'], 'count', 'filter'));

        $second = $page(['all', '', '', 1, 12]);
        $this->assertCount(3, $second['rows']);
        $this->assertSame(1, $second['page']);

        // A page past the last gives the last, and a size that is not offered gives the first one.
        $this->assertSame(1, $page(['all', '', '', 9, 12])['page']);
        $this->assertCount(12, $page(['all', '', '', 0, 100000])['rows']);

        $own = $page(['all', '', 'own', 0, 24]);
        $this->assertSame(13, $own['total']);
        $this->assertNotContains('Example site one', array_column($own['rows'], 'name'));

        // The search is found in the name, in the description and in the name of the owner.
        $this->assertSame(['Example site two'], array_column($page(['all', 'TUTORS', '', 0, 12])['rows'], 'name'));
        $this->assertSame(13, $page(['all', 'example owner', '', 0, 12])['total']);
        // Own 1 and Own 10 to Own 13.
        $this->assertSame(
            ['' => 5, 'site' => 0, 'own' => 5],
            array_column($page(['all', 'Own 1', '', 0, 12])['counts'], 'count', 'filter')
        );
    }

    /**
     * The list of the site is searched, filtered and paged by the server too, in its order, with how many dashboards each
     * filter has and whether the list has anything to download.
     */
    public function test_site_list_is_paged(): void {
        $this->resetAfterTest();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $this->setAdminUser();
        $page = static fn(array $args): array => external_api::clean_returnvalue(
            get_dashboards::execute_returns(),
            get_dashboards::execute(...$args)
        );
        $this->assertFalse($page(['site'])['exportable']);
        // The dashboard of Moodle is found by the name it shows, not by the one it keeps.
        (new \local_multidash\dashboard\store())->ensure_standard();
        $shown = get_string('standard_name', 'local_multidash');
        $this->assertSame([$shown], array_column($page(['site', $shown, '', 0, 12])['rows'], 'name'));
        $this->assertFalse($page(['site'])['exportable']);
        $dashboards->remove_standard();

        for ($i = 1; $i <= 14; $i++) {
            $dashboards->create_dashboard(['name' => "Site $i", 'enabled' => $i % 2]);
        }
        $dashboards->create_dashboard(['name' => 'Example site', 'description' => 'For the tutors of the term']);

        $first = $page(['site', '', '', 0, 12]);
        $this->assertCount(12, $first['rows']);
        $this->assertSame(15, $first['total']);
        $this->assertSame(['Site 1', 'Site 2'], array_slice(array_column($first['rows'], 'name'), 0, 2));
        $this->assertSame(['' => 15, 'enabled' => 8, 'disabled' => 7], array_column($first['counts'], 'count', 'filter'));
        $this->assertTrue($first['exportable']);
        $this->assertSame(['Site 13', 'Site 14', 'Example site'], array_column($page(['site', '', '', 1, 12])['rows'], 'name'));

        $disabled = $page(['site', '', 'disabled', 0, 24]);
        $this->assertSame(7, $disabled['total']);
        $this->assertNotContains(true, array_column($disabled['rows'], 'enabled'));
        // A filter of another list is no filter.
        $this->assertSame(15, $page(['site', '', 'own', 0, 12])['total']);

        // Every word is found, in any order, in the name or in the description.
        $this->assertSame(['Example site'], array_column($page(['site', 'tutors example', '', 0, 12])['rows'], 'name'));
        $this->assertSame(
            ['' => 6, 'enabled' => 3, 'disabled' => 3],
            array_column($page(['site', 'site 1', '', 0, 12])['counts'], 'count', 'filter')
        );
    }

    /**
     * A person's own list is paged by the server and holds only their dashboards.
     */
    public function test_own_list_is_paged(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $other = $generator->create_user();
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:manageown', CAP_ALLOW, $userrole, \context_system::instance()->id, true);
        for ($i = 1; $i <= 13; $i++) {
            $dashboards->create_dashboard(['name' => "Mine $i", 'ownerid' => $person->id]);
        }
        $dashboards->create_dashboard(['name' => 'Mine too', 'ownerid' => $other->id]);
        $this->setUser($person);
        $page = static fn(array $args): array => external_api::clean_returnvalue(
            get_dashboards::execute_returns(),
            get_dashboards::execute(...$args)
        );

        $first = $page(['own', '', '', 0, 12]);
        $this->assertCount(12, $first['rows']);
        $this->assertSame(13, $first['total']);
        $this->assertSame(['' => 13], array_column($first['counts'], 'count', 'filter'));
        $this->assertTrue($first['exportable']);
        $this->assertSame(['Mine 13'], array_column($page(['own', '', '', 1, 12])['rows'], 'name'));
        $this->assertSame(5, $page(['own', 'mine 1', '', 0, 12])['total']);
        $this->assertSame(0, $page(['own', 'too', '', 0, 12])['total']);

        // A change answers with the first page of the list, not with all of it.
        $this->assertCount(12, self::call(duplicate_dashboard::class, [reset($first['rows'])['id']]));
    }

    /**
     * Each row says how many blocks its dashboard has, and the blocks of other pages are not counted.
     */
    public function test_rows_count_the_blocks_of_their_dashboard(): void {
        global $DB;

        $this->resetAfterTest();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $this->setAdminUser();
        $two = $dashboards->create_dashboard(['name' => 'Two', 'blocks' => 'html,calendar_month']);
        $dashboards->create_dashboard(['name' => 'None']);
        $dashboards->create_dashboard(['name' => 'Own', 'ownerid' => get_admin()->id, 'blocks' => 'html']);
        // A block of the same context on another page.
        $DB->insert_record('block_instances', ['blockname' => 'html', 'parentcontextid' => \context_system::instance()->id,
            'showinsubcontexts' => 0, 'pagetypepattern' => 'site-index', 'subpagepattern' => $two->subpage(),
            'defaultregion' => 'side-pre', 'defaultweight' => 0, 'configdata' => '', 'timecreated' => time(),
            'timemodified' => time()]);

        $this->assertSame(['Two' => 2, 'None' => 0], array_column(self::call(get_dashboards::class, ['site']), 'blocks', 'name'));
        $this->assertSame(['Own' => 1], array_column(self::call(get_dashboards::class, ['own']), 'blocks', 'name'));
        $this->assertSame(
            ['Two' => 2, 'None' => 0, 'Own' => 1],
            array_column(self::call(get_dashboards::class, ['all']), 'blocks', 'name')
        );
    }

    /**
     * The list of every dashboard has the ones of the site first, in their order, then the personal ones, newest first,
     * whatever place each one has in the list of its owner.
     */
    public function test_every_dashboard_is_ordered(): void {
        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $this->setAdminUser();
        $first = $generator->create_user();
        $second = $generator->create_user();
        $dashboards->create_dashboard(['name' => 'Site one']);
        $dashboards->create_dashboard(['name' => 'Oldest', 'ownerid' => $first->id]);
        $dashboards->create_dashboard(['name' => 'Older', 'ownerid' => $first->id]);
        $dashboards->create_dashboard(['name' => 'Newest', 'ownerid' => $second->id]);
        $last = $dashboards->create_dashboard(['name' => 'Site two']);
        \local_multidash\dashboard\manager::instance()->move($last, -1);

        $this->assertSame(
            ['Site two', 'Site one', 'Newest', 'Older', 'Oldest'],
            array_column(self::call(get_dashboards::class, ['all']), 'name')
        );
    }

    /**
     * A person who may make dashboards of their own but not use dashboards cannot list them, as their page refuses them.
     */
    public function test_own_list_needs_view(): void {
        $this->resetAfterTest();
        $person = $this->getDataGenerator()->create_user();
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        $system = \context_system::instance();
        assign_capability('local/multidash:manageown', CAP_ALLOW, $userrole, $system->id, true);
        assign_capability('local/multidash:view', CAP_PROHIBIT, $userrole, $system->id, true);
        $this->setUser($person);

        $this->expectException(\required_capability_exception::class);
        $this->expectExceptionMessage(get_capability_string('local/multidash:view'));
        self::call(get_dashboards::class, ['own']);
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
