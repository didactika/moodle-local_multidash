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

use local_multidash\audience\resolver;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * Which dashboards a person can use and which one they are using.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(resolver::class)]
final class resolver_test extends \advanced_testcase {
    /**
     * Ids of a list of dashboards, in their order.
     *
     * @param array $dashboards Dashboards by id.
     * @return int[]
     */
    private static function ids(array $dashboards): array {
        return array_values(array_map(static fn($dashboard) => $dashboard->id, $dashboards));
    }

    /**
     * A person gets the enabled dashboards of the site given to everyone, to a role they have anywhere, to a cohort they
     * are in or to them by name, in the order of the site, and then their own.
     */
    public function test_available_by_every_kind_of_audience(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');

        $person = $generator->create_user();
        $other = $generator->create_user();
        $course = $generator->create_course();
        $generator->enrol_user($person->id, $course->id, 'student');
        $cohort = $generator->create_cohort();
        cohort_add_member($cohort->id, $person->id);
        $studentrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'student']);

        $all = $dashboards->create_dashboard(['everyone' => true]);
        $byrole = $dashboards->create_dashboard(['roles' => [$studentrole]]);
        $bycohort = $dashboards->create_dashboard(['cohorts' => [$cohort->id]]);
        $byname = $dashboards->create_dashboard(['users' => [$person->id]]);
        $dashboards->create_dashboard(['users' => [$other->id]]);
        $dashboards->create_dashboard(['everyone' => true, 'enabled' => 0]);
        $dashboards->create_dashboard();
        $own = $dashboards->create_dashboard(['ownerid' => $person->id]);
        $dashboards->create_dashboard(['ownerid' => $other->id]);

        $available = (new resolver())->available((int) $person->id);
        $this->assertSame([$all->id, $byrole->id, $bycohort->id, $byname->id, $own->id], self::ids($available));
    }

    /**
     * A person starts with the first dashboard they can use, keeps the one they choose, and goes back to the first one
     * when the chosen one is no longer theirs.
     */
    public function test_current_follows_the_choice(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();

        $first = $dashboards->create_dashboard(['everyone' => true]);
        $second = $dashboards->create_dashboard(['users' => [$person->id]]);

        $resolver = new resolver();
        $this->assertSame($first->id, $resolver->current((int) $person->id)->id);

        $resolver->choose((int) $person->id, $second);
        $this->assertSame($second->id, (new resolver())->current((int) $person->id)->id);

        dashboard\manager::instance()->delete($second);
        $this->assertSame($first->id, (new resolver())->current((int) $person->id)->id);
        $this->assertNull(get_user_preferences(resolver::PREFERENCE, null, $person->id));
    }

    /**
     * Without the capability to switch, a person always gets the first dashboard, whatever they chose before.
     */
    public function test_current_without_switch_is_the_first(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();

        $first = $dashboards->create_dashboard(['everyone' => true]);
        $second = $dashboards->create_dashboard(['everyone' => true]);
        set_user_preference(resolver::PREFERENCE, $second->id, $person->id);

        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:switch', CAP_PROHIBIT, $userrole, \context_system::instance()->id, true);

        $this->assertSame($first->id, (new resolver())->current((int) $person->id)->id);
    }

    /**
     * A person who can use no dashboard keeps the dashboard of Moodle, and cannot choose one that is not theirs.
     */
    public function test_nothing_available(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $person = $generator->create_user();
        $theirs = $dashboards->create_dashboard(['users' => [$generator->create_user()->id]]);

        $resolver = new resolver();
        $this->assertNull($resolver->current((int) $person->id));
        $this->expectException(\moodle_exception::class);
        $resolver->choose((int) $person->id, $theirs);
    }
}
