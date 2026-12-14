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

namespace local_multidash\audience\type;

/**
 * The people who have a role anywhere in the site: in a course, a category or the whole site.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class role extends audience_type {
    /** @var string The name of the type. */
    public const NAME = 'role';

    /**
     * The name the database keeps for the type.
     *
     * @return string
     */
    public function name(): string {
        return self::NAME;
    }

    /**
     * What people call the type.
     *
     * @return string
     */
    public function label(): string {
        return get_string('audience_type_role', 'local_multidash');
    }

    /**
     * What the type is for.
     *
     * @return string
     */
    public function description(): string {
        return get_string('audience_type_role_desc', 'local_multidash');
    }

    /**
     * The roles to choose from.
     *
     * @param \MoodleQuickForm $mform The form.
     * @param string $field The name of the field.
     */
    public function add_picker(\MoodleQuickForm $mform, string $field): void {
        $roles = [];
        foreach ($this->offered() as $role) {
            $roles[$role->id] = $role->localname;
        }
        $mform->addElement('autocomplete', $field, get_string('audience_pick_role', 'local_multidash'), $roles, [
            'multiple' => true,
            'noselectionstring' => get_string('audience_pick_none', 'local_multidash'),
        ]);
    }

    /**
     * What some roles are called.
     *
     * @param int[] $ids Ids of the roles.
     * @return string[]
     */
    public function target_names(array $ids): array {
        $names = [];
        foreach (role_fix_names(get_all_roles(), \context_system::instance(), ROLENAME_ORIGINAL) as $role) {
            if (in_array((int) $role->id, $ids, true)) {
                $names[(int) $role->id] = self::plain($role->localname);
            }
        }
        return $names;
    }

    /**
     * A person matches the roles they have anywhere.
     *
     * @param string $targetfield The SQL expression of the id of the target.
     * @param int $userid Id of the person.
     * @return array
     */
    public function match_sql(string $targetfield, int $userid): array {
        return ["$targetfield IN (SELECT ra.roleid FROM {role_assignments} ra WHERE ra.userid = :role_userid)",
            ['role_userid' => $userid]];
    }

    /**
     * A role is found on another site by its short name.
     *
     * @param int $id Id of the role.
     * @return array|null
     */
    public function export_target(int $id): ?array {
        global $DB;

        $role = $DB->get_record('role', ['id' => $id], 'id, shortname');
        return $role ? ['key' => $role->shortname, 'label' => $this->target_names([$id])[$id] ?? $role->shortname] : null;
    }

    /**
     * The role with a short name.
     *
     * @param string $key The short name.
     * @return int|null
     */
    public function find_target(string $key): ?int {
        foreach ($this->offered() as $role) {
            if ($role->shortname === $key) {
                return (int) $role->id;
            }
        }
        // A role nobody can hold here, such as the one of every authenticated user, is replaced or left out.
        return null;
    }

    /**
     * The roles a dashboard can be given to.
     *
     * @return string[]
     */
    public function replacement_choices(): array {
        $roles = [];
        foreach ($this->offered() as $role) {
            $roles[(int) $role->id] = self::plain($role->localname);
        }
        return $roles;
    }

    /**
     * The roles a dashboard can be given to: the ones a person can hold, assigned somewhere in the site. The role every
     * authenticated user has and the one of guests are never assigned, so a rule with them would match nobody; giving a
     * dashboard to everyone is done with the kind everyone instead. A role that can be assigned in no context and has never
     * been assigned is left out for the same reason.
     *
     * @return \stdClass[] The roles, with their names for this site in localname, by id.
     */
    private function offered(): array {
        global $CFG, $DB;

        $sql = "SELECT r.id
                  FROM {role} r
                 WHERE EXISTS (SELECT 1 FROM {role_context_levels} rcl WHERE rcl.roleid = r.id)
                    OR EXISTS (SELECT 1 FROM {role_assignments} ra WHERE ra.roleid = r.id)";
        $held = array_flip(array_map('intval', $DB->get_fieldset_sql($sql)));
        $never = [(int) ($CFG->defaultuserroleid ?? 0), (int) ($CFG->guestroleid ?? 0)];
        $roles = [];
        foreach (role_fix_names(get_all_roles(), \context_system::instance(), ROLENAME_ORIGINAL) as $role) {
            $id = (int) $role->id;
            if (isset($held[$id]) && !in_array($id, $never, true) && $role->archetype !== 'guest') {
                $roles[$id] = $role;
            }
        }
        return $roles;
    }
}
