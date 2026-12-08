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

use local_multidash\audience\assignment_store;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * Making, copying, ordering and removing dashboards, with their blocks and who gets them.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\dashboard\manager
 * @covers     \local_multidash\dashboard\block_pages
 * @covers     \local_multidash\dashboard\store
 */
final class manager_test extends \advanced_testcase {
    /**
     * The regions the blocks of a dashboard are in, by block.
     *
     * @param dashboard\dashboard $dashboard The dashboard.
     * @return string[]
     */
    private static function regions(dashboard\dashboard $dashboard): array {
        global $DB;

        $conditions = ['parentcontextid' => $dashboard->context()->id, 'pagetypepattern' => block_pages::PAGETYPE,
            'subpagepattern' => $dashboard->subpage()];
        return $DB->get_records_menu('block_instances', $conditions, 'blockname', 'blockname, defaultregion');
    }

    /**
     * A dashboard that starts with the blocks of the standard dashboard has its content in the first column and its
     * drawer in the second, or in the first when the arrangement has one column.
     */
    public function test_create_from_standard(): void {
        global $CFG, $DB;
        require_once($CFG->dirroot . '/my/lib.php');
        $this->resetAfterTest();
        $this->setAdminUser();

        $page = my_get_page(null, MY_PAGE_PRIVATE);
        // The standard dashboard starts with blocks of its own; the test puts there only the ones it looks for.
        $DB->delete_records('block_instances', ['parentcontextid' => \context_system::instance()->id,
            'pagetypepattern' => block_pages::PAGETYPE, 'subpagepattern' => (string) $page->id]);
        $standard = new \moodle_page();
        $standard->set_context(\context_system::instance());
        $standard->set_pagetype(block_pages::PAGETYPE);
        $standard->set_subpage((string) $page->id);
        $standard->set_url('/my/indexsys.php');
        $standard->blocks->add_regions(['content', 'side-post'], false);
        $standard->blocks->add_block('html', 'side-post', 0, false, block_pages::PAGETYPE, (string) $page->id);
        $standard->blocks->add_block('calendar_month', 'content', 0, false, block_pages::PAGETYPE, (string) $page->id);

        $manager = manager::instance();
        $two = $manager->create((object) ['name' => 'Two', 'layout' => 'mainside'], null, manager::START_STANDARD);
        $regions = self::regions($two);
        $this->assertSame(layout::MAIN, $regions['calendar_month']);
        $this->assertSame(layout::SECOND, $regions['html']);

        $one = $manager->create((object) ['name' => 'One', 'layout' => 'single'], null, manager::START_STANDARD);
        $this->assertSame([layout::MAIN], array_values(array_unique(self::regions($one))));
    }

    /**
     * A copy of a dashboard of the site keeps its look and its blocks, starts disabled and is given to nobody; a copy for a
     * person is theirs and enabled.
     */
    public function test_duplicate(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $person = $this->getDataGenerator()->create_user();

        $original = $dashboards->create_dashboard(['name' => 'Study', 'layout' => 'three', 'surface' => 'elevated',
            'everyone' => true, 'blocks' => 'html,calendar_month']);
        $manager = manager::instance();

        $copy = $manager->duplicate($original, null);
        $this->assertSame(get_string('copyof', 'local_multidash', 'Study'), $copy->name);
        $this->assertSame('three', $copy->layout);
        $this->assertSame('elevated', $copy->surface);
        $this->assertFalse($copy->enabled);
        $this->assertTrue((new assignment_store())->get($copy->id)->is_empty());
        $this->assertSame(2, (new block_pages())->count($copy));

        $own = $manager->duplicate($original, (int) $person->id);
        $this->assertSame((int) $person->id, $own->ownerid);
        $this->assertTrue($own->enabled);
        $this->assertSame(\context_user::instance($person->id)->id, $own->context()->id);
        $this->assertSame(2, (new block_pages())->count($own));
    }

    /**
     * Removing a dashboard removes its blocks, who gets it and the choice of whoever was using it.
     */
    public function test_delete(): void {
        global $DB;
        $this->resetAfterTest();
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $person = $this->getDataGenerator()->create_user();

        $dashboard = $dashboards->create_dashboard(['users' => [$person->id], 'blocks' => 'html']);
        set_user_preference(audience\resolver::PREFERENCE, $dashboard->id, $person->id);
        manager::instance()->delete($dashboard);

        $this->assertNull((new store())->find($dashboard->id));
        $this->assertSame(0, (new block_pages())->count($dashboard));
        $this->assertFalse($DB->record_exists(assignment_store::TABLE, ['dashboardid' => $dashboard->id]));
        $this->assertNull(get_user_preferences(audience\resolver::PREFERENCE, null, $person->id));
    }

    /**
     * A dashboard moves one place in its own list, and never past its ends.
     */
    public function test_move(): void {
        $this->resetAfterTest();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $first = $dashboards->create_dashboard();
        $second = $dashboards->create_dashboard();
        $third = $dashboards->create_dashboard();
        $store = new store();

        $manager = manager::instance();
        $manager->move($third, -1);
        $manager->move($first, -1);
        $order = array_values(array_map(static fn($dashboard) => $dashboard->id, $store->site_dashboards()));
        $this->assertSame([$first->id, $third->id, $second->id], $order);
    }

    /**
     * Deleting a cohort, a role or a person takes them out of who gets each dashboard, and a person who is deleted loses
     * the dashboards they made.
     */
    public function test_observers(): void {
        global $DB;
        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $cohort = $generator->create_cohort();
        $roleid = $generator->create_role();

        $site = $dashboards->create_dashboard(['users' => [$person->id], 'cohorts' => [$cohort->id], 'roles' => [$roleid]]);
        $own = $dashboards->create_dashboard(['ownerid' => $person->id]);

        cohort_delete_cohort($cohort);
        delete_role($roleid);
        delete_user($person);

        $this->assertSame(0, $DB->count_records(assignment_store::TABLE, ['dashboardid' => $site->id]));
        $this->assertNull((new store())->find($own->id));
    }
}
