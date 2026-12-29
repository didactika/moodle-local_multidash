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

namespace local_multidash\dashboard;

use local_multidash\event\dashboard_deleted;
use local_multidash\external\delete_dashboard;
use local_multidash\external\get_dashboards;

/**
 * The notice to the owner of a personal dashboard someone else deletes.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\dashboard\deletion_notice
 * @covers     \local_multidash\external\delete_dashboard
 */
final class deletion_notice_test extends \advanced_testcase {
    /**
     * A person who may make dashboards of their own, with one.
     *
     * @param array $fields Fields of the person.
     * @return array The person and the dashboard.
     */
    private function owner_with_dashboard(array $fields = []): array {
        $owner = $this->getDataGenerator()->create_user($fields + ['firstname' => 'Ana', 'lastname' => 'Student']);
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $dashboard = $dashboards->create_dashboard(['ownerid' => $owner->id, 'name' => 'Mine <b>&</b> "yours"']);
        return [$owner, $dashboard];
    }

    /**
     * Call the web service as the browser does.
     *
     * @param int $id The dashboard.
     * @param bool $notify Whether the owner is told.
     * @return array The answer.
     */
    private function delete(int $id, bool $notify): array {
        $answer = delete_dashboard::execute($id, 'all', $notify);
        return \core_external\external_api::clean_returnvalue(delete_dashboard::execute_returns(), $answer);
    }

    /**
     * The owner gets a message that names the dashboard and who deleted it, and the event says it was sent.
     */
    public function test_owner_is_told(): void {
        $this->resetAfterTest();
        $this->preventResetByRollback();
        [$owner, $dashboard] = $this->owner_with_dashboard();
        $this->setAdminUser();
        $messages = $this->redirectMessages();
        $events = $this->redirectEvents();

        $answer = $this->delete($dashboard->id, true);

        $this->assertFalse($answer['noticefailed']);
        $sent = $messages->get_messages();
        $this->assertCount(1, $sent);
        $this->assertSame((int) $owner->id, (int) $sent[0]->useridto);
        $this->assertSame('dashboarddeleted', $sent[0]->eventtype);
        $this->assertStringContainsString('Mine', $sent[0]->subject);
        $this->assertStringContainsString(fullname(get_admin()) . ' deleted your dashboard', $sent[0]->fullmessage);
        $this->assertStringNotContainsString('<b>', $sent[0]->fullmessage . $sent[0]->fullmessagehtml);
        $this->assertStringNotContainsString('"yours"', $sent[0]->fullmessagehtml);
        $deleted = array_values(array_filter($events->get_events(), static fn($event) => $event instanceof dashboard_deleted));
        $this->assertTrue($deleted[0]->other['notified']);
    }

    /**
     * A notice that cannot be sent is said to the person who deletes; the dashboard is deleted and the event says so.
     */
    public function test_notice_that_cannot_be_sent(): void {
        global $DB;
        $this->resetAfterTest();
        $this->preventResetByRollback();
        [, $dashboard] = $this->owner_with_dashboard();
        $this->setAdminUser();
        $DB->delete_records('message_providers', ['component' => 'local_multidash', 'name' => 'dashboarddeleted']);
        $events = $this->redirectEvents();

        $answer = $this->delete($dashboard->id, true);

        $this->assertDebuggingCalled();
        $this->assertTrue($answer['noticefailed']);
        $this->assertNull((new store())->find($dashboard->id));
        $deleted = array_values(array_filter($events->get_events(), static fn($event) => $event instanceof dashboard_deleted));
        $this->assertFalse($deleted[0]->other['notified']);
    }

    /**
     * Nobody is told when it is not asked, of a dashboard of the site or of one's own, or a suspended owner.
     */
    public function test_nobody_to_tell(): void {
        $this->resetAfterTest();
        $this->preventResetByRollback();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        [, $unasked] = $this->owner_with_dashboard();
        [, $suspended] = $this->owner_with_dashboard(['suspended' => 1]);
        $this->setAdminUser();
        $site = $dashboards->create_dashboard(['name' => 'Site']);
        global $USER;
        $own = $dashboards->create_dashboard(['ownerid' => $USER->id, 'name' => 'Own']);
        $messages = $this->redirectMessages();
        $events = $this->redirectEvents();

        $this->assertFalse($this->delete($unasked->id, false)['noticefailed']);
        foreach ([$suspended, $site, $own] as $dashboard) {
            $this->assertFalse($this->delete($dashboard->id, true)['noticefailed']);
        }

        $this->assertCount(0, $messages->get_messages());
        foreach ($events->get_events() as $event) {
            if ($event instanceof dashboard_deleted) {
                $this->assertFalse($event->other['notified']);
            }
        }
    }

    /**
     * Asking for the notice does not let anyone delete what they may not.
     */
    public function test_notify_needs_the_capability_to_delete(): void {
        $this->resetAfterTest();
        [, $dashboard] = $this->owner_with_dashboard();
        $this->setUser($this->getDataGenerator()->create_user());
        $messages = $this->redirectMessages();

        try {
            $this->delete($dashboard->id, true);
            $this->fail('The dashboard of someone else was deleted.');
        } catch (\required_capability_exception $exception) {
            $this->assertNotNull((new store())->find($dashboard->id));
        }
        $this->assertCount(0, $messages->get_messages());
    }

    /**
     * The list of every dashboard says which dashboards are of someone else and whose owner can be told.
     */
    public function test_list_says_who_can_be_told(): void {
        $this->resetAfterTest();
        $this->owner_with_dashboard(['firstname' => 'Ana']);
        $this->owner_with_dashboard(['firstname' => 'Bea', 'suspended' => 1]);
        $this->setAdminUser();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $this->getDataGenerator()->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        global $USER;
        $dashboards->create_dashboard(['ownerid' => $USER->id, 'name' => 'Own']);

        $rows = get_dashboards::execute('all', '', 'own')['rows'];
        $flags = [];
        foreach ($rows as $row) {
            $flags[explode(' ', $row['owner'])[0]] = [$row['others'], $row['notifiable']];
        }

        $this->assertSame([true, true], $flags['Ana']);
        $this->assertSame([true, false], $flags['Bea']);
        $this->assertSame([false, false], $flags[explode(' ', fullname($USER))[0]]);
    }
}
