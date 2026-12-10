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
 * People chosen by name.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class user extends audience_type {
    /** @var string The name of the type. */
    public const NAME = 'user';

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
        return get_string('audience_type_user', 'local_multidash');
    }

    /**
     * What the type is for.
     *
     * @return string
     */
    public function description(): string {
        return get_string('audience_type_user_desc', 'local_multidash');
    }

    /**
     * The people to choose from, searched as they are typed.
     *
     * @param \MoodleQuickForm $mform The form.
     * @param string $field The name of the field.
     */
    public function add_picker(\MoodleQuickForm $mform, string $field): void {
        $mform->addElement('autocomplete', $field, get_string('audience_pick_user', 'local_multidash'), [], [
            'ajax' => 'core_user/form_user_selector',
            'multiple' => true,
            'noselectionstring' => get_string('audience_pick_none', 'local_multidash'),
            'valuehtmlcallback' => static function ($userid): string {
                $user = \core_user::get_user((int) $userid);
                return $user ? s(fullname($user)) : '';
            },
        ]);
    }

    /**
     * What some people are called.
     *
     * @param int[] $ids Ids of the people.
     * @return string[]
     */
    public function target_names(array $ids): array {
        global $DB;

        $names = [];
        if ($ids) {
            $fields = \core_user\fields::for_name()->get_sql('', false, '', '', false)->selects;
            foreach ($DB->get_records_list('user', 'id', $ids, '', 'id, deleted, ' . $fields) as $person) {
                if (!$person->deleted) {
                    $names[(int) $person->id] = fullname($person);
                }
            }
        }
        return $names;
    }

    /**
     * A person matches the rule that names them.
     *
     * @param string $targetfield The SQL expression of the id of the target.
     * @param int $userid Id of the person.
     * @return array
     */
    public function match_sql(string $targetfield, int $userid): array {
        return ["$targetfield = :user_userid", ['user_userid' => $userid]];
    }

    /**
     * A person is found on another site by their username.
     *
     * @param int $id Id of the person.
     * @return array|null
     */
    public function export_target(int $id): ?array {
        global $DB;

        $person = $DB->get_record('user', ['id' => $id, 'deleted' => 0], 'id, username');
        return $person ? ['key' => $person->username, 'label' => $this->target_names([$id])[$id] ?? $person->username] : null;
    }

    /**
     * The person with a username.
     *
     * @param string $key The username.
     * @return int|null
     */
    public function find_target(string $key): ?int {
        global $CFG, $DB;

        $id = $DB->get_field('user', 'id', ['username' => $key, 'deleted' => 0, 'mnethostid' => $CFG->mnet_localhost_id]);
        return $id === false ? null : (int) $id;
    }
}
