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

use local_multidash\audience\type\audience_type;
use local_multidash\hook\audience_types;

/**
 * A kind of audience another plugin could add: the people who log in with manual accounts.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class local_multidash_test_manual_accounts extends audience_type {
    /** @var string The name the database keeps. */
    public const NAME = 'manualaccounts';

    /**
     * Offer the kind through the hook.
     *
     * @param audience_types $hook The hook.
     */
    public static function register(audience_types $hook): void {
        $hook->add(new self());
    }

    /**
     * The name the database keeps.
     *
     * @return string
     */
    public function name(): string {
        return self::NAME;
    }

    /**
     * What people call it.
     *
     * @return string
     */
    public function label(): string {
        return 'Manual accounts';
    }

    /**
     * It has no targets to choose.
     *
     * @return bool
     */
    public function has_targets(): bool {
        return false;
    }

    /**
     * The one target.
     *
     * @param int[] $ids Ids of the targets.
     * @return string[]
     */
    public function target_names(array $ids): array {
        return [0 => 'Manual accounts'];
    }

    /**
     * The people with a manual account match.
     *
     * @param string $targetfield The SQL expression of the id of the target.
     * @param int $userid Id of the person.
     * @return array
     */
    public function match_sql(string $targetfield, int $userid): array {
        return ["EXISTS (SELECT 1 FROM {user} mu WHERE mu.id = :manualaccounts_userid AND mu.auth = 'manual')",
            ['manualaccounts_userid' => $userid]];
    }
}
