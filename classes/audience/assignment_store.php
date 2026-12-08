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
 * Who gets each dashboard of the site, as the database keeps it: everyone, the people with a role, the members of a
 * cohort or one person.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class assignment_store {
    /** @var string The table of who gets each dashboard. */
    public const TABLE = 'local_multidash_assign';

    /** @var string Everyone who can use dashboards. */
    public const ALL = 'all';

    /** @var string The people who have a role anywhere in the site. */
    public const ROLE = 'role';

    /** @var string The members of a cohort. */
    public const COHORT = 'cohort';

    /** @var string One person. */
    public const USER = 'user';

    /**
     * Who gets a dashboard.
     *
     * @param int $dashboardid Id of the dashboard.
     * @return audience
     */
    public function get(int $dashboardid): audience {
        global $DB;

        $ids = [self::ROLE => [], self::COHORT => [], self::USER => []];
        $everyone = false;
        foreach ($DB->get_records(self::TABLE, ['dashboardid' => $dashboardid], 'id ASC') as $record) {
            if ($record->targettype === self::ALL) {
                $everyone = true;
            } else if (isset($ids[$record->targettype])) {
                $ids[$record->targettype][] = (int) $record->targetid;
            }
        }
        return new audience($everyone, $ids[self::ROLE], $ids[self::COHORT], $ids[self::USER]);
    }

    /**
     * Say who gets a dashboard, in place of whoever got it before.
     *
     * @param int $dashboardid Id of the dashboard.
     * @param audience $audience Who gets it now.
     */
    public function set(int $dashboardid, audience $audience): void {
        global $DB;

        $wanted = [];
        if ($audience->everyone) {
            $wanted[self::ALL . ':0'] = [self::ALL, 0];
        }
        $given = [self::ROLE => $audience->roleids, self::COHORT => $audience->cohortids, self::USER => $audience->userids];
        foreach ($given as $type => $ids) {
            foreach ($ids as $id) {
                $wanted[$type . ':' . $id] = [$type, $id];
            }
        }

        $transaction = $DB->start_delegated_transaction();
        foreach ($DB->get_records(self::TABLE, ['dashboardid' => $dashboardid]) as $record) {
            $key = $record->targettype . ':' . (int) $record->targetid;
            if (isset($wanted[$key])) {
                unset($wanted[$key]);
            } else {
                $DB->delete_records(self::TABLE, ['id' => $record->id]);
            }
        }
        foreach ($wanted as [$type, $id]) {
            $DB->insert_record(self::TABLE, (object) ['dashboardid' => $dashboardid, 'targettype' => $type, 'targetid' => $id,
                'timecreated' => time()]);
        }
        $transaction->allow_commit();
    }

    /**
     * Forget who gets a dashboard that is removed.
     *
     * @param int $dashboardid Id of the dashboard.
     */
    public function delete_for_dashboard(int $dashboardid): void {
        global $DB;

        $DB->delete_records(self::TABLE, ['dashboardid' => $dashboardid]);
    }

    /**
     * Forget a role, a cohort or a person that no longer exists.
     *
     * @param string $type One of the ROLE, COHORT and USER constants.
     * @param int $targetid Id of the role, the cohort or the person.
     */
    public function delete_target(string $type, int $targetid): void {
        global $DB;

        $DB->delete_records(self::TABLE, ['targettype' => $type, 'targetid' => $targetid]);
    }

    /**
     * Who gets each dashboard of the site, in one read.
     *
     * @return audience[] By id of the dashboard; a dashboard nobody gets is not in the list.
     */
    public function all(): array {
        global $DB;

        $grouped = [];
        foreach ($DB->get_records(self::TABLE, null, 'id ASC') as $record) {
            $grouped[$record->dashboardid][$record->targettype][] = (int) $record->targetid;
        }
        return array_map(static fn(array $types): audience => new audience(
            isset($types[self::ALL]),
            $types[self::ROLE] ?? [],
            $types[self::COHORT] ?? [],
            $types[self::USER] ?? [],
        ), $grouped);
    }
}
