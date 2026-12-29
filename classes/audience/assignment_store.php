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
 * Who can see each dashboard of the site, as the database keeps it: one row for each rule, a kind of audience and one of its
 * targets. The kinds are the ones of {@see type\registry}; this store does not need to know them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class assignment_store {
    /** @var string The table of who can see each dashboard. */
    public const TABLE = 'local_multidash_assign';

    /**
     * Who can see a dashboard.
     *
     * @param int $dashboardid Id of the dashboard.
     * @return audience
     */
    public function get(int $dashboardid): audience {
        global $DB;

        $rules = [];
        foreach ($DB->get_records(self::TABLE, ['dashboardid' => $dashboardid], 'id ASC') as $record) {
            $rules[$record->targettype][] = (int) $record->targetid;
        }
        return new audience($rules);
    }

    /**
     * Say who can see a dashboard, in place of whoever could before.
     *
     * @param int $dashboardid Id of the dashboard.
     * @param audience $audience Who can see it now.
     */
    public function set(int $dashboardid, audience $audience): void {
        global $DB;

        $wanted = [];
        foreach ($audience->rules as $type => $ids) {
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
     * Forget who could see a dashboard that is removed.
     *
     * @param int $dashboardid Id of the dashboard.
     */
    public function delete_for_dashboard(int $dashboardid): void {
        global $DB;

        $DB->delete_records(self::TABLE, ['dashboardid' => $dashboardid]);
    }

    /**
     * Forget a target that no longer exists, such as a role, a cohort or a person that was deleted.
     *
     * @param string $type Name of the kind of audience.
     * @param int $targetid Id of the target.
     */
    public function delete_target(string $type, int $targetid): void {
        global $DB;

        $DB->delete_records(self::TABLE, ['targettype' => $type, 'targetid' => $targetid]);
    }

    /**
     * Which of some dashboards are given to someone by name: a person who is not deleted, read in one query.
     *
     * @param int[] $dashboardids Ids of the dashboards.
     * @return int[] Ids of the dashboards given to a person.
     */
    public function with_people(array $dashboardids): array {
        global $DB;

        if (!$dashboardids) {
            return [];
        }
        [$insql, $params] = $DB->get_in_or_equal($dashboardids, SQL_PARAMS_NAMED);
        $sql = 'SELECT DISTINCT a.dashboardid
                  FROM {' . self::TABLE . '} a
                  JOIN {user} u ON u.id = a.targetid AND u.deleted = 0
                 WHERE a.targettype = :byuser AND a.dashboardid ' . $insql;
        return array_map('intval', $DB->get_fieldset_sql($sql, $params + ['byuser' => type\user::NAME]));
    }

    /**
     * Whether any dashboard of the site but the one of Moodle is given to someone by name.
     *
     * @return bool
     */
    public function site_has_people(): bool {
        global $DB;

        $sql = 'SELECT 1
                  FROM {' . self::TABLE . '} a
                  JOIN {user} u ON u.id = a.targetid AND u.deleted = 0
                  JOIN {local_multidash_dash} d ON d.id = a.dashboardid AND d.ownerid IS NULL AND d.standard = 0
                 WHERE a.targettype = :byuser';
        return $DB->record_exists_sql($sql, ['byuser' => type\user::NAME]);
    }

    /**
     * Who can see each of some dashboards, in one read.
     *
     * @param int[] $dashboardids Ids of the dashboards.
     * @return audience[] By id of the dashboard; a dashboard nobody can see is not in the list.
     */
    public function for_dashboards(array $dashboardids): array {
        global $DB;

        if (!$dashboardids) {
            return [];
        }
        $grouped = [];
        foreach ($DB->get_records_list(self::TABLE, 'dashboardid', $dashboardids, 'id ASC') as $record) {
            $grouped[(int) $record->dashboardid][$record->targettype][] = (int) $record->targetid;
        }
        return array_map(static fn(array $rules): audience => new audience($rules), $grouped);
    }
}
