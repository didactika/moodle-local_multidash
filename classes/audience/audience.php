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

use local_multidash\audience\type\everyone;

/**
 * Who can see a dashboard of the site: a list of rules, each a kind of audience and one of its targets (a role, a cohort, a
 * person...). A person who matches any rule can see the dashboard.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class audience {
    /** @var int[][] The ids of the targets of each kind, by name of the kind. */
    public readonly array $rules;

    /**
     * Describe who can see a dashboard.
     *
     * @param array $rules The ids of the targets of each kind, by name of the kind; a kind without targets, such as everyone,
     * has the target 0.
     */
    public function __construct(array $rules = []) {
        $clean = [];
        foreach ($rules as $type => $ids) {
            $ids = (array) $ids;
            $targets = self::clean_ids($ids);
            if ($type === everyone::NAME || (!$targets && in_array(0, array_map('intval', $ids), true))) {
                $targets = $ids ? [0] : [];
            }
            $ids = $targets;
            if ($ids) {
                $clean[(string) $type] = $ids;
            }
        }
        $this->rules = $clean;
    }

    /**
     * Whether everyone can see the dashboard.
     *
     * @return bool
     */
    public function everyone(): bool {
        return isset($this->rules[everyone::NAME]);
    }

    /**
     * The targets of one kind.
     *
     * @param string $type Name of the kind.
     * @return int[]
     */
    public function ids(string $type): array {
        return $this->rules[$type] ?? [];
    }

    /**
     * Whether nobody can see the dashboard.
     *
     * @return bool
     */
    public function is_empty(): bool {
        return !$this->rules;
    }

    /**
     * How many rules there are.
     *
     * @return int
     */
    public function count(): int {
        return array_sum(array_map('count', $this->rules));
    }

    /**
     * The same audience with some more rules.
     *
     * @param string $type Name of the kind.
     * @param int[] $ids Ids of the targets; [0] for a kind without targets.
     * @return self
     */
    public function with(string $type, array $ids): self {
        $rules = $this->rules;
        $rules[$type] = array_merge($rules[$type] ?? [], $type === everyone::NAME ? [0] : $ids);
        return new self($rules);
    }

    /**
     * The same audience without one rule.
     *
     * @param string $type Name of the kind.
     * @param int $id Id of the target.
     * @return self
     */
    public function without(string $type, int $id): self {
        $rules = $this->rules;
        $rules[$type] = array_values(array_diff($rules[$type] ?? [], [$id]));
        if ($type === everyone::NAME) {
            unset($rules[$type]);
        }
        return new self($rules);
    }

    /**
     * A list of ids without repeats, zeroes or anything that is not a number.
     *
     * @param array $ids What was written.
     * @return int[]
     */
    private static function clean_ids(array $ids): array {
        return array_values(array_unique(array_filter(array_map('intval', $ids), static fn(int $id): bool => $id > 0)));
    }
}
