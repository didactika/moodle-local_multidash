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
use local_multidash\audience\type\registry;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;
use local_multidash\preferences;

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
    public const PREFERENCE = preferences::CURRENT;

    /** @var string The cache of the session that keeps the dashboard a person chose, when it is not remembered. */
    public const SESSION_CACHE = 'current';

    /** @var string The key of the dashboard chosen in that cache. */
    private const SESSION_KEY = 'dashboard';

    /** @var array[] The dashboards each person can use, kept while the request lasts. */
    private array $available = [];

    /**
     * The dashboards a person can use: the ones of the site in their order, then their own while they may have dashboards of
     * their own. Without that, their own are kept but not used, until they may again.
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

        // Each kind of audience says which of its rules a person matches; a rule of a kind no plugin offers any more matches
        // nobody.
        $conditions = [];
        $params = ['ownerid' => $userid];
        $index = 0;
        foreach (registry::types() as $name => $type) {
            [$match, $matchparams] = $type->match_sql('a.targetid', $userid);
            $conditions[] = "(a.targettype = :type$index AND ($match))";
            $params["type$index"] = $name;
            $params += $matchparams;
            $index++;
        }
        $table = store::TABLE;
        $assign = assignment_store::TABLE;
        $matches = implode(' OR ', $conditions);
        $sql = "SELECT d.*
                  FROM {{$table}} d
                 WHERE d.ownerid = :ownerid
                    OR (d.standard = 1 AND d.enabled = 1)
                    OR (d.ownerid IS NULL AND d.enabled = 1 AND EXISTS (
                           SELECT 1
                             FROM {{$assign}} a
                            WHERE a.dashboardid = d.id
                              AND ($matches)
                       ))
              ORDER BY d.sortorder ASC, d.id ASC";
        $records = $DB->get_records_sql($sql, $params);

        $site = [];
        $own = [];
        $mayown = access::can_manage_own($userid);
        foreach ($records as $record) {
            $dashboard = dashboard::from_record($record);
            if ($dashboard->is_site()) {
                $site[$dashboard->id] = $dashboard;
            } else if ($mayown) {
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
            $chosen = $this->chosen($userid);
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
        global $USER;

        if ((int) $USER->id === $userid) {
            self::session()->set(self::SESSION_KEY, $dashboard->id);
        }
        if (preferences::remembers($userid)) {
            set_user_preference(self::PREFERENCE, $dashboard->id, $userid);
        } else {
            unset_user_preference(self::PREFERENCE, $userid);
        }
    }

    /**
     * Turn on or off whether the dashboard a person chooses is remembered for the next time they come back. The dashboard in
     * use now becomes the one remembered, or stops being remembered, so the two never disagree.
     *
     * @param int $userid Id of the person.
     * @param bool $on Whether to remember it.
     */
    public function remember(int $userid, bool $on): void {
        set_user_preference(preferences::REMEMBER, (int) $on, $userid);
        $current = $this->current($userid);
        if ($current !== null) {
            $this->choose($userid, $current);
        }
    }

    /**
     * The dashboard a person chose: the one of this session or, when the site and the person remember it, the one they chose
     * last time.
     *
     * @param int $userid Id of the person.
     * @return int Id of the dashboard, 0 when they chose none.
     */
    private function chosen(int $userid): int {
        global $USER;

        if ((int) $USER->id === $userid) {
            $chosen = (int) self::session()->get(self::SESSION_KEY);
            if ($chosen > 0) {
                return $chosen;
            }
        }
        return preferences::remembers($userid) ? (int) get_user_preferences(self::PREFERENCE, 0, $userid) : 0;
    }

    /**
     * The cache that keeps the dashboard the person who is logged in chose, while their session lasts.
     *
     * @return \cache_session
     */
    private static function session(): \cache_session {
        return \cache::make('local_multidash', self::SESSION_CACHE);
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
