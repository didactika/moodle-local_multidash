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

use local_multidash\access;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;

/**
 * Which dashboards a person can use, and which one they are using.
 *
 * A person can use the enabled dashboards of the site they are given (as everyone, by a role, by a cohort or by name)
 * and the ones they made. The one they use is the one they chose, kept as a user preference, while they can still use it
 * and may switch; otherwise it is the first one they can use.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class resolver {
    /** @var string The user preference that keeps the dashboard a person chose. */
    public const PREFERENCE = 'local_multidash_current';

    /** @var array[] The dashboards each person can use, kept while the request lasts. */
    private array $available = [];

    /**
     * The dashboards a person can use: the ones of the site in their order, then their own.
     *
     * @param int $userid Id of the person.
     * @return dashboard[] By id.
     */
    public function available(int $userid): array {
        global $DB;

        if (isset($this->available[$userid])) {
            return $this->available[$userid];
        }
        if (!access::can_view($userid)) {
            return $this->available[$userid] = [];
        }

        $table = store::TABLE;
        $assign = assignment_store::TABLE;
        $sql = "SELECT d.*
                  FROM {{$table}} d
                 WHERE d.ownerid = :ownerid
                    OR (d.ownerid IS NULL AND d.enabled = 1 AND EXISTS (
                           SELECT 1
                             FROM {{$assign}} a
                            WHERE a.dashboardid = d.id
                              AND (a.targettype = :everyone
                                   OR (a.targettype = :byuser AND a.targetid = :userid)
                                   OR (a.targettype = :bycohort AND a.targetid IN (
                                          SELECT cm.cohortid FROM {cohort_members} cm WHERE cm.userid = :cohortuser))
                                   OR (a.targettype = :byrole AND a.targetid IN (
                                          SELECT ra.roleid FROM {role_assignments} ra WHERE ra.userid = :roleuser)))
                       ))
              ORDER BY d.sortorder ASC, d.id ASC";
        $records = $DB->get_records_sql($sql, [
            'ownerid' => $userid,
            'everyone' => assignment_store::ALL,
            'byuser' => assignment_store::USER,
            'userid' => $userid,
            'bycohort' => assignment_store::COHORT,
            'cohortuser' => $userid,
            'byrole' => assignment_store::ROLE,
            'roleuser' => $userid,
        ]);

        $site = [];
        $own = [];
        foreach ($records as $record) {
            $dashboard = dashboard::from_record($record);
            if ($dashboard->is_site()) {
                $site[$dashboard->id] = $dashboard;
            } else {
                $own[$dashboard->id] = $dashboard;
            }
        }
        return $this->available[$userid] = $site + $own;
    }

    /**
     * Whether a person can use a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int $userid Id of the person.
     * @return bool
     */
    public function is_available(dashboard $dashboard, int $userid): bool {
        return isset($this->available($userid)[$dashboard->id]);
    }

    /**
     * The dashboard a person is using.
     *
     * @param int $userid Id of the person.
     * @return dashboard|null Null when they can use none, and so keep the dashboard of Moodle.
     */
    public function current(int $userid): ?dashboard {
        $available = $this->available($userid);
        if (!$available) {
            return null;
        }
        if (access::can_switch($userid)) {
            $chosen = (int) get_user_preferences(self::PREFERENCE, 0, $userid);
            if (isset($available[$chosen])) {
                return $available[$chosen];
            }
        }
        return reset($available);
    }

    /**
     * Keep the dashboard a person chose.
     *
     * @param int $userid Id of the person.
     * @param dashboard $dashboard The dashboard, which they must be able to use.
     */
    public function choose(int $userid, dashboard $dashboard): void {
        if (!$this->is_available($dashboard, $userid)) {
            throw new \moodle_exception('error_notavailable', 'local_multidash');
        }
        set_user_preference(self::PREFERENCE, $dashboard->id, $userid);
    }

    /**
     * Forget a dashboard that is removed, for everyone who had chosen it.
     *
     * @param int $dashboardid Id of the dashboard.
     */
    public function forget(int $dashboardid): void {
        global $DB;

        // The value of a preference is a text column, which some databases only compare through sql_compare_text().
        $where = 'name = :name AND ' . $DB->sql_compare_text('value') . ' = :value';
        $DB->delete_records_select('user_preferences', $where, ['name' => self::PREFERENCE, 'value' => (string) $dashboardid]);
        $this->available = [];
    }

    /**
     * Read again who can use what, after dashboards or the people who get them changed in this request.
     */
    public function reset(): void {
        $this->available = [];
    }
}
