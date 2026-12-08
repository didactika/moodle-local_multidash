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

/**
 * Who gets a dashboard of the site: everyone, or the people who have one of some roles, belong to one of some cohorts or
 * are named one by one. A person who matches any of them gets the dashboard.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class audience {
    /** @var bool Whether everyone who can use dashboards gets it. */
    public readonly bool $everyone;

    /** @var int[] Ids of the roles whose people get it. */
    public readonly array $roleids;

    /** @var int[] Ids of the cohorts whose members get it. */
    public readonly array $cohortids;

    /** @var int[] Ids of the people who get it by name. */
    public readonly array $userids;

    /**
     * Describe who gets a dashboard.
     *
     * @param bool $everyone Whether everyone who can use dashboards gets it.
     * @param array $roleids Ids of the roles whose people get it.
     * @param array $cohortids Ids of the cohorts whose members get it.
     * @param array $userids Ids of the people who get it by name.
     */
    public function __construct(bool $everyone = false, array $roleids = [], array $cohortids = [], array $userids = []) {
        $this->everyone = $everyone;
        $this->roleids = self::ids($roleids);
        $this->cohortids = self::ids($cohortids);
        $this->userids = self::ids($userids);
    }

    /**
     * Whether nobody gets the dashboard.
     *
     * @return bool
     */
    public function is_empty(): bool {
        return !$this->everyone && !$this->roleids && !$this->cohortids && !$this->userids;
    }

    /**
     * A list of ids without repeats, zeroes or anything that is not a number.
     *
     * @param array $ids What was written.
     * @return int[]
     */
    private static function ids(array $ids): array {
        return array_values(array_unique(array_filter(array_map('intval', $ids), static fn(int $id): bool => $id > 0)));
    }
}
