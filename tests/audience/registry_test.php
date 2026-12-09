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

namespace local_multidash\audience;

use local_multidash\audience\type\registry;
use local_multidash\dashboard\manager;
use local_multidash\hook\audience_types;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * The kinds of audience: the ones of the plugin and the ones another plugin adds through the hook.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(registry::class)]
#[CoversClass(audience_types::class)]
final class registry_test extends \advanced_testcase {
    /**
     * Forget the kinds gathered by another test.
     */
    protected function tearDown(): void {
        registry::reset();
        parent::tearDown();
    }

    /**
     * Without other plugins there are the four kinds of the plugin, in the order they are offered.
     */
    public function test_core_types(): void {
        registry::reset();
        $this->assertSame(['all', 'role', 'cohort', 'user'], array_keys(registry::types()));
        $this->assertNull(registry::get('nothing'));
    }

    /**
     * A kind another plugin adds is offered after the others and decides who sees a dashboard like the kinds of the plugin.
     */
    public function test_type_from_another_plugin(): void {
        $this->resetAfterTest();
        $this->getDataGenerator()->get_plugin_generator('local_multidash')->remove_standard();
        \core\di::set(\core\hook\manager::class, \core\hook\manager::phpunit_get_instance([
            'test_plugin' => __DIR__ . '/../fixtures/audience_hooks.php',
        ]));
        registry::reset();

        $this->assertSame(['all', 'role', 'cohort', 'user', 'manualaccounts'], array_keys(registry::types()));

        $generator = $this->getDataGenerator();
        $manual = $generator->create_user(['auth' => 'manual']);
        $other = $generator->create_user(['auth' => 'nologin']);
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboard = $dashboards->create_dashboard(['name' => 'Manual']);
        manager::instance()->assign($dashboard, new audience(['manualaccounts' => [0]]));

        $resolver = new resolver();
        $this->assertSame([$dashboard->id], array_keys($resolver->available((int) $manual->id)));
        $this->assertSame([], array_keys($resolver->available((int) $other->id)));
    }

    /**
     * A kind with a name the database could not keep is left out, and the developer is told.
     */
    public function test_invalid_name(): void {
        $hook = new audience_types();
        $type = new class extends \local_multidash\audience\type\user {
            /**
             * A name with capitals and spaces.
             *
             * @return string
             */
            public function name(): string {
                return 'Not Valid';
            }
        };
        $hook->add($type);
        $this->assertDebuggingCalled();
        $this->assertSame([], $hook->get_types());
    }
}
