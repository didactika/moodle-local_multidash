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

use local_multidash\audience\type\role;

/**
 * The roles a dashboard of the site can be given to.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\audience\type\role
 */
final class role_test extends \advanced_testcase {
    /**
     * The id of a role.
     *
     * @param string $shortname Its short name.
     * @return int
     */
    private static function id(string $shortname): int {
        return (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => $shortname], MUST_EXIST);
    }

    /**
     * Only the roles a person can hold are offered: never the one every authenticated user has nor the one of guests, which
     * nobody is assigned and so would match nobody, nor a role assigned in no context; a role with assignments stays.
     */
    public function test_only_roles_people_hold_are_offered(): void {
        global $DB;

        $this->resetAfterTest();
        $generator = $this->getDataGenerator();
        $unassignable = $generator->create_role(['shortname' => 'example_unassignable']);
        $DB->delete_records('role_context_levels', ['roleid' => $unassignable]);
        $held = $generator->create_role(['shortname' => 'example_held']);
        $DB->delete_records('role_context_levels', ['roleid' => $held]);
        $generator->role_assign($held, $generator->create_user()->id);

        $offered = array_keys((new role())->replacement_choices());
        foreach (['student', 'editingteacher', 'manager'] as $shortname) {
            $this->assertContains(self::id($shortname), $offered);
        }
        $this->assertContains($held, $offered);
        foreach (['user', 'guest', 'frontpage'] as $shortname) {
            $this->assertNotContains(self::id($shortname), $offered);
        }
        $this->assertNotContains($unassignable, $offered);
    }

    /**
     * A file that gives a dashboard to a role nobody holds here asks for another one, as it does for a role the site lacks.
     */
    public function test_roles_nobody_holds_are_not_found(): void {
        $this->resetAfterTest();
        $type = new role();

        $this->assertSame(self::id('student'), $type->find_target('student'));
        $this->assertNull($type->find_target('user'));
        $this->assertNull($type->find_target('guest'));
        $this->assertNull($type->find_target('example_missing'));
    }
}
