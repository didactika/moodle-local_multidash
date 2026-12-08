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
 * Everyone who can use dashboards.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class everyone extends audience_type {
    /** @var string The name of the type. */
    public const NAME = 'all';

    /**
     * The name the database keeps for the type.
     *
     * @return string
     */
    public function name(): string {
        return self::NAME;
    }

    /**
     * Everyone is the same on every site.
     *
     * @param int $id Always 0.
     * @return array|null
     */
    public function export_target(int $id): ?array {
        return ['key' => '', 'label' => $this->label()];
    }

    /**
     * Everyone is the same on every site.
     *
     * @param string $key Always empty.
     * @return int|null
     */
    public function find_target(string $key): ?int {
        return 0;
    }

    /**
     * What people call the type.
     *
     * @return string
     */
    public function label(): string {
        return get_string('audience_type_all', 'local_multidash');
    }

    /**
     * What the type is for.
     *
     * @return string
     */
    public function description(): string {
        return get_string('audience_type_all_desc', 'local_multidash');
    }

    /**
     * Everyone has no targets to choose.
     *
     * @return bool
     */
    public function has_targets(): bool {
        return false;
    }

    /**
     * The one target of everyone.
     *
     * @param int[] $ids Ids of the targets.
     * @return string[]
     */
    public function target_names(array $ids): array {
        return [0 => get_string('audience_everyone', 'local_multidash')];
    }

    /**
     * Everyone matches.
     *
     * @param string $targetfield The SQL expression of the id of the target.
     * @param int $userid Id of the person.
     * @return array
     */
    public function match_sql(string $targetfield, int $userid): array {
        return ['1 = 1', []];
    }
}
