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
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * Making, copying, ordering and removing dashboards, with their blocks and who gets them.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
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
     * A dashboard that starts with the blocks of the standard dashboard has a welcome text and the content of the standard
     * dashboard in its first column, and the blocks of the drawer in the drawer.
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
        $standard->blocks->add_block('calendar_upcoming', 'side-post', 0, false, block_pages::PAGETYPE, (string) $page->id);
        $standard->blocks->add_block('calendar_month', 'content', 0, false, block_pages::PAGETYPE, (string) $page->id);

        $manager = manager::instance();
        $dashboard = $manager->create((object) ['name' => 'Two'], null);
        $first = $dashboard->layout->first_region();
        $this->assertSame(
            ['calendar_month' => $first, 'calendar_upcoming' => 'side-post', 'html' => $first],
            self::regions($dashboard)
        );
        $config = unserialize_object(base64_decode($DB->get_field('block_instances', 'configdata', ['blockname' => 'html',
            'subpagepattern' => $dashboard->subpage()])));
        $this->assertSame(get_string('welcome_title', 'local_multidash'), $config->title);
    }

    /**
     * When a column or a section is removed, its blocks go to a region that is left: the last column of their section, or the
     * first column of the section above.
     */
    public function test_set_sections_moves_blocks(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        /** @var local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $dashboard = $dashboards->create_dashboard(['name' => 'Study', 'sections' => [
            ['id' => 'top', 'widths' => [12]],
            ['id' => 'mid', 'widths' => [4, 4, 4]],
            ['id' => 'end', 'widths' => [6, 6]],
        ]]);
        $dashboards->add_block($dashboard, 'calendar_month', 'md-mid-c');
        $dashboards->add_block($dashboard, 'calendar_upcoming', 'md-end-b');
        $dashboards->add_block($dashboard, 'html', 'md-top-a');

        $manager = manager::instance();
        $changed = $manager->set_sections($dashboard, [['id' => 'mid', 'widths' => [8, 4]], ['id' => 'top', 'widths' => [12]],
            ['id' => '', 'widths' => [3, 9]]]);

        $this->assertSame(['mid', 'top'], [$changed->layout->sections[0]->id, $changed->layout->sections[1]->id]);
        $this->assertSame([3, 9], $changed->layout->sections[2]->widths);
        $this->assertSame(
            ['calendar_month' => 'md-mid-b', 'calendar_upcoming' => 'md-mid-a', 'html' => 'md-top-a'],
            self::regions($changed)
        );
    }

    /**
     * The installation adds the dashboard of Moodle: everyone can use it while it is enabled, only its state changes here,
     * and it is never copied or removed.
     */
    public function test_standard_dashboard(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $person = $this->getDataGenerator()->create_user();
        $store = new store();
        $standard = $store->standard();
        $this->assertNotNull($standard);
        $this->assertTrue($standard->is_standard());
        $this->assertSame($standard->id, $store->ensure_standard()->id);

        $resolver = new \local_multidash\audience\resolver();
        $this->assertTrue($resolver->is_available($standard, (int) $person->id));
        $this->assertFalse(\local_multidash\access::can_edit($standard));
        $this->assertFalse(\local_multidash\access::can_delete($standard));
        $this->assertTrue(\local_multidash\access::can_order($standard));

        $manager = manager::instance();
        $changed = $manager->update($standard, (object) ['name' => 'Other', 'enabled' => 0, 'surface' => 'flat']);
        $this->assertFalse($changed->enabled);
        $this->assertSame('theme', $changed->surface);
        $this->assertSame(get_string('standard_name', 'local_multidash'), $changed->display_name());
        $resolver->reset();
        $this->assertFalse($resolver->is_available($changed, (int) $person->id));

        try {
            $manager->delete($changed);
            $this->fail('The dashboard of Moodle was removed.');
        } catch (\coding_exception $exception) {
            $this->assertNotNull($store->standard());
        }
        $this->expectException(\coding_exception::class);
        $manager->duplicate($changed, null);
    }

    /**
     * A copy of a dashboard of the site keeps its look and its blocks, starts disabled and is given to nobody; a copy for a
     * person is theirs and enabled.
     */
    public function test_duplicate(): void {
        global $DB;

        $this->resetAfterTest();
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $person = $this->getDataGenerator()->create_user();

        $original = $dashboards->create_dashboard(['name' => 'Study', 'sections' => [['id' => 'a', 'widths' => [4, 4, 4]]],
            'surface' => 'elevated',
            'everyone' => true, 'blocks' => 'html,calendar_month']);
        $manager = manager::instance();
        // A permission changed on one of its blocks goes with the copy.
        $studentrole = (int) $DB->get_field('role', 'id', ['shortname' => 'student']);
        $htmlid = (int) $DB->get_field('block_instances', 'id', ['blockname' => 'html', 'subpagepattern' => $original->subpage()]);
        role_change_permission($studentrole, \context_block::instance($htmlid), 'moodle/block:view', CAP_PROHIBIT);

        $copy = $manager->duplicate($original, null);
        $copiedid = (int) $DB->get_field('block_instances', 'id', ['blockname' => 'html', 'subpagepattern' => $copy->subpage()]);
        $this->assertEquals(CAP_PROHIBIT, $DB->get_field('role_capabilities', 'permission', ['roleid' => $studentrole,
            'contextid' => \context_block::instance($copiedid)->id, 'capability' => 'moodle/block:view']));
        $this->assertSame(get_string('copyof', 'local_multidash', 'Study'), $copy->name);
        $this->assertSame([4, 4, 4], $copy->layout->sections[0]->widths);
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
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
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
     * The log of the site is told when a dashboard is created, changed or removed, with its owner when it is personal.
     */
    public function test_events(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $person = $this->getDataGenerator()->create_user();
        $manager = manager::instance();
        $sink = $this->redirectEvents();
        $taken = static function () use ($sink): array {
            $events = array_values(array_filter(
                $sink->get_events(),
                static fn(\core\event\base $event): bool => $event instanceof event\dashboard_event
            ));
            $sink->clear();
            return $events;
        };

        $site = $manager->create((object) ['name' => 'Study'], null, manager::START_EMPTY);
        [$created] = $taken();
        $this->assertInstanceOf(event\dashboard_created::class, $created);
        $this->assertSame('c', $created->crud);
        $this->assertSame($site->id, $created->objectid);
        $this->assertSame(store::TABLE, $created->objecttable);
        $this->assertNull($created->relateduserid);
        $this->assertSame('Study', $created->other['name']);
        $this->assertSame((int) get_admin()->id, (int) $created->userid);
        $this->assertEquals(new \moodle_url('/local/multidash/view.php', ['id' => $site->id]), $created->get_url());
        $this->assertStringContainsString("'Study'", $created->get_description());

        $manager->update($site, (object) ['name' => 'Study hall']);
        $manager->set_enabled($site, false);
        $manager->assign($site, new audience\audience(['all' => [0]]));
        $updated = $taken();
        $this->assertSame(array_fill(0, 3, event\dashboard_updated::class), array_map('get_class', $updated));
        $this->assertSame('Study hall', $updated[0]->other['name']);

        $own = $manager->duplicate($site, (int) $person->id);
        [$copied] = $taken();
        $this->assertInstanceOf(event\dashboard_created::class, $copied);
        $this->assertSame((int) $person->id, $copied->relateduserid);

        $manager->delete($own);
        [$deleted] = $taken();
        $this->assertInstanceOf(event\dashboard_deleted::class, $deleted);
        $this->assertSame('d', $deleted->crud);
        $this->assertSame((int) $person->id, $deleted->relateduserid);
        $this->assertEquals(new \moodle_url('/local/multidash/report.php'), $deleted->get_url());

        $manager->create((object) ['name' => 'Left behind'], (int) $person->id, manager::START_EMPTY);
        $taken();
        $manager->delete_owned_by((int) $person->id);
        [$removed] = $taken();
        $this->assertInstanceOf(event\dashboard_deleted::class, $removed);
        $this->assertSame('Left behind', $removed->other['name']);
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
