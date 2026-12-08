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
 * The members of a cohort.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class cohort extends audience_type {
    /** @var string The name of the type. */
    public const NAME = 'cohort';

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
        return get_string('audience_type_cohort', 'local_multidash');
    }

    /**
     * What the type is for.
     *
     * @return string
     */
    public function description(): string {
        return get_string('audience_type_cohort_desc', 'local_multidash');
    }

    /**
     * The cohorts to choose from, searched as they are typed.
     *
     * @param \MoodleQuickForm $mform The form.
     * @param string $field The name of the field.
     */
    public function add_picker(\MoodleQuickForm $mform, string $field): void {
        $mform->addElement('cohort', $field, get_string('audience_pick_cohort', 'local_multidash'), [
            'multiple' => true,
            'includes' => 'all',
            'noselectionstring' => get_string('audience_pick_none', 'local_multidash'),
        ]);
    }

    /**
     * What some cohorts are called.
     *
     * @param int[] $ids Ids of the cohorts.
     * @return string[]
     */
    public function target_names(array $ids): array {
        global $DB;

        $names = [];
        if ($ids) {
            foreach ($DB->get_records_list('cohort', 'id', $ids, '', 'id, name, contextid') as $cohort) {
                $names[(int) $cohort->id] = self::plain(format_string(
                    $cohort->name,
                    true,
                    ['context' => \context::instance_by_id($cohort->contextid, IGNORE_MISSING) ?: \context_system::instance()]
                ));
            }
        }
        return $names;
    }

    /**
     * A person matches the cohorts they belong to.
     *
     * @param string $targetfield The SQL expression of the id of the target.
     * @param int $userid Id of the person.
     * @return array
     */
    public function match_sql(string $targetfield, int $userid): array {
        return ["$targetfield IN (SELECT cm.cohortid FROM {cohort_members} cm WHERE cm.userid = :cohort_userid)",
            ['cohort_userid' => $userid]];
    }

    /** @var int The most cohorts offered to replace one that is missing. */
    private const MAX_CHOICES = 500;

    /**
     * A cohort is found on another site by its idnumber or, when it has none, by its name.
     *
     * @param int $id Id of the cohort.
     * @return array|null
     */
    public function export_target(int $id): ?array {
        global $DB;

        $cohort = $DB->get_record('cohort', ['id' => $id], 'id, name, idnumber');
        if (!$cohort) {
            return null;
        }
        $key = (string) $cohort->idnumber !== '' ? 'idnumber:' . $cohort->idnumber : 'name:' . $cohort->name;
        return ['key' => $key, 'label' => $this->target_names([$id])[$id] ?? $cohort->name];
    }

    /**
     * The cohort with an idnumber, or with a name when it was exported without one.
     *
     * @param string $key idnumber: or name: and the value.
     * @return int|null
     */
    public function find_target(string $key): ?int {
        global $DB;

        [$field, $value] = array_pad(explode(':', $key, 2), 2, '');
        if (!in_array($field, ['idnumber', 'name'], true) || $value === '') {
            return null;
        }
        $ids = $DB->get_fieldset_select('cohort', 'id', $DB->sql_equal($field, ':value'), ['value' => $value]);
        return count($ids) === 1 ? (int) reset($ids) : null;
    }

    /**
     * The cohorts of the site, by name.
     *
     * @return string[]
     */
    public function replacement_choices(): array {
        global $DB;

        $ids = array_keys($DB->get_records('cohort', null, 'name ASC', 'id', 0, self::MAX_CHOICES));
        return $this->target_names(array_map('intval', $ids));
    }
}
