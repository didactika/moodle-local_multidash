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

namespace local_multidash\privacy;

use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;
use core_privacy\tests\provider_testcase;
use local_multidash\audience\assignment_store;
use local_multidash\audience\resolver;
use local_multidash\dashboard\store;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * What the plugin keeps about a person, how it is exported and how it is deleted.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(provider::class)]
final class provider_test extends provider_testcase {
    /**
     * A person with a dashboard of their own, one of the site given to them by name and a chosen dashboard.
     *
     * @return array The person, their dashboard and the one of the site.
     */
    private function person_with_data(): array {
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $own = $dashboards->create_dashboard(['name' => 'Focus', 'ownerid' => $person->id]);
        $site = $dashboards->create_dashboard(['name' => 'Study', 'users' => [$person->id]]);
        set_user_preference(resolver::PREFERENCE, $own->id, $person->id);
        return [$person, $own, $site];
    }

    /**
     * The contexts of a person are their own, for the dashboards they made, and the system, for the ones given by name.
     */
    public function test_contexts_and_users(): void {
        $this->resetAfterTest();
        [$person] = $this->person_with_data();
        $this->getDataGenerator()->create_user();

        $contexts = provider::get_contexts_for_userid((int) $person->id)->get_contextids();
        sort($contexts);
        $expected = [\context_system::instance()->id, \context_user::instance($person->id)->id];
        sort($expected);
        $this->assertSame($expected, array_map('intval', $contexts));

        $userlist = new userlist(\context_user::instance($person->id), 'local_multidash');
        provider::get_users_in_context($userlist);
        $this->assertSame([(int) $person->id], array_map('intval', $userlist->get_userids()));
    }

    /**
     * The export has the dashboards the person made, the ones given to them by name and the one they chose.
     */
    public function test_export(): void {
        $this->resetAfterTest();
        [$person, $own] = $this->person_with_data();

        $this->export_context_data_for_user((int) $person->id, \context_user::instance($person->id), 'local_multidash');
        $data = writer::with_context(\context_user::instance($person->id))
            ->get_data([get_string('privacy:path:dashboards', 'local_multidash')]);
        $this->assertSame('Focus', $data->dashboards[0]['name']);

        $this->export_context_data_for_user((int) $person->id, \context_system::instance(), 'local_multidash');
        $given = writer::with_context(\context_system::instance())->get_data([get_string('privacy:path:given', 'local_multidash')]);
        $this->assertSame('Study', $given->dashboards[0]['name']);

        provider::export_user_preferences((int) $person->id);
        $preferences = writer::with_context(\context_system::instance())->get_user_preferences('local_multidash');
        $this->assertEquals($own->id, $preferences->{resolver::PREFERENCE}->value);
    }

    /**
     * Deleting the data of a person removes the dashboards they made and takes them out of the ones given by name, and
     * leaves the others as they are.
     */
    public function test_delete_for_user(): void {
        global $DB;
        $this->resetAfterTest();
        [$person, $own, $site] = $this->person_with_data();
        [$other, $othersown] = $this->person_with_data();

        $contexts = [\context_user::instance($person->id)->id, \context_system::instance()->id];
        provider::delete_data_for_user(new approved_contextlist($person, 'local_multidash', $contexts));

        $this->assertNull((new store())->find($own->id));
        $this->assertNotNull((new store())->find($site->id));
        $this->assertFalse($DB->record_exists(assignment_store::TABLE, ['targettype' => \local_multidash\audience\type\user::NAME,
            'targetid' => $person->id]));
        $this->assertNotNull((new store())->find($othersown->id));
        $this->assertTrue($DB->record_exists(assignment_store::TABLE, ['targettype' => \local_multidash\audience\type\user::NAME,
            'targetid' => $other->id]));
    }

    /**
     * Deleting the data of some people of the system takes them out of the dashboards given by name.
     */
    public function test_delete_for_users(): void {
        global $DB;
        $this->resetAfterTest();
        [$person] = $this->person_with_data();
        [$other] = $this->person_with_data();

        provider::delete_data_for_users(new approved_userlist(
            \context_system::instance(),
            'local_multidash',
            [(int) $person->id]
        ));

        $this->assertFalse($DB->record_exists(assignment_store::TABLE, ['targetid' => $person->id,
            'targettype' => \local_multidash\audience\type\user::NAME]));
        $this->assertTrue($DB->record_exists(assignment_store::TABLE, ['targetid' => $other->id,
            'targettype' => \local_multidash\audience\type\user::NAME]));
    }
}
