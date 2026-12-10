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
 * A kind of audience a dashboard of the site can be given to: everyone, the people with a role, the members of a cohort,
 * people by name, or any kind another plugin adds through the hook {@see \local_multidash\hook\audience_types}.
 *
 * A rule of an audience is a type and the id of one of its targets (a role, a cohort, a person...). A type says how its
 * targets are chosen in a form, what they are called, and which of them a person matches, as SQL, so the dashboards of a
 * person are found in one query whatever the types are.
 *
 * When dashboards are exported, a type describes each target by what identifies it on any site (a short name, an idnumber,
 * a username), finds it again on the site they are imported into and, when it is not there, offers the targets it can be
 * replaced with. A type that does none of this has its rules left out of an export, with a warning.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
abstract class audience_type {
    /**
     * The name the database keeps for the type: lowercase letters, digits and underscores, at most 40 characters. A type of
     * another plugin starts with the name of that plugin, such as local_example_team.
     *
     * @return string
     */
    abstract public function name(): string;

    /**
     * What people call the type, such as "Role".
     *
     * @return string
     */
    abstract public function label(): string;

    /**
     * What the type is for, in one sentence, shown when its targets are chosen.
     *
     * @return string
     */
    public function description(): string {
        return '';
    }

    /**
     * Whether the type has targets to choose. A type without them, such as everyone, is one rule with the target 0.
     *
     * @return bool
     */
    public function has_targets(): bool {
        return true;
    }

    /**
     * Add to a form the field where the targets are chosen: one field, named as given, whose value is a list of ids.
     *
     * @param \MoodleQuickForm $mform The form.
     * @param string $field The name of the field.
     */
    public function add_picker(\MoodleQuickForm $mform, string $field): void {
    }

    /**
     * What some targets are called. A target that no longer exists is left out.
     *
     * @param int[] $ids Ids of the targets.
     * @return string[] Name by id, as plain text.
     */
    abstract public function target_names(array $ids): array;

    /**
     * The condition a rule of this type meets when a person matches it, as SQL over the id of the target of the rule.
     *
     * @param string $targetfield The SQL expression of the id of the target, such as a.targetid.
     * @param int $userid Id of the person.
     * @return array The SQL and its named parameters; parameter names start with the name of the type.
     */
    abstract public function match_sql(string $targetfield, int $userid): array;

    /**
     * Plain text from a text Moodle made ready for a page.
     *
     * @param string $html The text, with its special characters written for HTML.
     * @return string
     */
    protected static function plain(string $html): string {
        return html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }

    /**
     * Describe a target so another site can find it.
     *
     * @param int $id Id of the target.
     * @return array|null What identifies it on any site (key) and what it is called (label), as plain text; null when the
     * type cannot be exported or the target no longer exists.
     */
    public function export_target(int $id): ?array {
        return null;
    }

    /**
     * The target of this site an exported one stands for.
     *
     * @param string $key What identifies it, as {@see self::export_target()} wrote it.
     * @return int|null Its id, or null when this site does not have it.
     */
    public function find_target(string $key): ?int {
        return null;
    }

    /**
     * The targets a target this site does not have can be replaced with, when it is imported.
     *
     * @return string[] Name by id, as plain text; empty when it can only be left out.
     */
    public function replacement_choices(): array {
        return [];
    }
}
