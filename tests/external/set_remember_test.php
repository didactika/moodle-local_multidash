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
use local_multidash\audience\resolver;
use local_multidash\preferences;

/**
 * The switch "Open it next time" of the menu of a dashboard, which saves through a web service.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\external\set_remember
 * @covers     \local_multidash\audience\resolver::remember
 */
final class set_remember_test extends \advanced_testcase {
    /**
     * Call the web service as the browser does and read its answer.
     *
     * @param bool $remember Whether to remember the dashboard chosen.
     * @return bool Whether it is remembered after the call.
     */
    private static function call(bool $remember): bool {
        $result = set_remember::execute($remember);
        return external_api::clean_returnvalue(set_remember::execute_returns(), $result)['remember'];
    }

    /**
     * Turning the switch keeps the preference and, with it, the dashboard in use now as the one remembered or forgotten.
     */
    public function test_switch_keeps_or_forgets_the_dashboard_in_use(): void {
        $this->resetAfterTest();
        set_config('remembercurrent', 1, 'local_multidash');
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $person = $generator->create_user();
        $this->setUser($person);
        $dashboards->create_dashboard(['everyone' => true]);
        $second = $dashboards->create_dashboard(['everyone' => true]);
        (new resolver())->choose((int) $person->id, $second);
        $this->assertSame($second->id, (int) get_user_preferences(resolver::PREFERENCE));

        $this->assertFalse(self::call(false));
        $this->assertSame('0', get_user_preferences(preferences::REMEMBER));
        $this->assertNull(get_user_preferences(resolver::PREFERENCE));
        // The dashboard of the session stays in use.
        $this->assertSame($second->id, (new resolver())->current((int) $person->id)->id);

        $this->assertTrue(self::call(true));
        $this->assertSame('1', get_user_preferences(preferences::REMEMBER));
        $this->assertSame($second->id, (int) get_user_preferences(resolver::PREFERENCE));
    }

    /**
     * When the site does not remember the dashboard chosen there is no switch, and the service changes nothing.
     */
    public function test_nothing_to_turn_when_the_site_does_not_remember(): void {
        $this->resetAfterTest();
        set_config('remembercurrent', 0, 'local_multidash');
        $this->setUser($this->getDataGenerator()->create_user());

        try {
            self::call(false);
            $this->fail('The service saved a preference the site does not use.');
        } catch (\invalid_parameter_exception $exception) {
            $this->assertNull(get_user_preferences(preferences::REMEMBER));
        }
    }

    /**
     * Whoever may not use the dashboards may not turn the switch either.
     */
    public function test_needs_the_dashboards(): void {
        $this->resetAfterTest();
        set_config('remembercurrent', 1, 'local_multidash');
        $userrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'user']);
        assign_capability('local/multidash:view', CAP_PROHIBIT, $userrole, \context_system::instance()->id, true);
        $this->setUser($this->getDataGenerator()->create_user());

        $this->expectException(\required_capability_exception::class);
        self::call(false);
    }
}
