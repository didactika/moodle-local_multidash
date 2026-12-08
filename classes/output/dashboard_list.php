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

namespace local_multidash\output;

use local_multidash\access;
use local_multidash\audience\assignment_store;
use local_multidash\audience\audience;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\store;

/**
 * The rows of a list of dashboards, as the page and the web services give them to the script that draws the list.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_list {
    /** @var int Most names of people a row carries; the rest are told as a number. */
    private const NAMED = 3;

    /**
     * The rows of the dashboards of the site, or of the ones a person made.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @param int $userid Id of the person who asks.
     * @return array[]
     */
    public function rows(string $scope, int $userid): array {
        $store = new store();
        $site = $scope === access::SCOPE_SITE;
        $dashboards = $site ? $store->site_dashboards() : $store->owned_by($userid);
        $audiences = $site ? (new assignment_store())->all() : [];
        $names = $this->names($audiences);
        $counts = (new block_pages())->counts();

        $rows = [];
        foreach ($dashboards as $dashboard) {
            $rows[] = $this->row(
                $dashboard,
                $audiences[$dashboard->id] ?? new audience(),
                $names,
                $counts[$dashboard->subpage()] ?? 0
            );
        }
        return $rows;
    }

    /**
     * One row.
     *
     * @param dashboard $dashboard The dashboard.
     * @param audience $audience Who gets it.
     * @param array[] $names The names of the roles, cohorts and people, by type and id.
     * @param int $blocks How many blocks it has.
     * @return array
     */
    private function row(dashboard $dashboard, audience $audience, array $names, int $blocks): array {
        $given = [];
        $groups = [assignment_store::ROLE => $audience->roleids, assignment_store::COHORT => $audience->cohortids];
        foreach ($groups as $type => $ids) {
            foreach ($ids as $id) {
                if (isset($names[$type][$id])) {
                    $given[] = ['type' => $type, 'label' => $names[$type][$id]];
                }
            }
        }
        foreach (array_slice($audience->userids, 0, self::NAMED) as $id) {
            if (isset($names[assignment_store::USER][$id])) {
                $given[] = ['type' => assignment_store::USER, 'label' => $names[assignment_store::USER][$id]];
            }
        }

        return [
            'id' => $dashboard->id,
            'name' => self::plain($dashboard->display_name()),
            'description' => self::plain($dashboard->display_description()),
            'layout' => $dashboard->layout,
            'layoutlabel' => layout::label($dashboard->layout),
            'enabled' => $dashboard->enabled,
            'blocks' => $blocks,
            'everyone' => $audience->everyone,
            'audience' => $audience->everyone ? [] : $given,
            'audiencemore' => $audience->everyone ? 0 : max(0, count($audience->userids) - self::NAMED),
            'viewurl' => (new \moodle_url('/local/multidash/view.php', ['id' => $dashboard->id]))->out(false),
            'editurl' => (new \moodle_url('/local/multidash/edit.php', ['id' => $dashboard->id]))->out(false),
        ];
    }

    /**
     * What the roles, the cohorts and the people who get dashboards are called.
     *
     * @param audience[] $audiences Who gets each dashboard.
     * @return array[] Name by id, for each type.
     */
    private function names(array $audiences): array {
        global $DB;

        $names = [assignment_store::ROLE => [], assignment_store::COHORT => [], assignment_store::USER => []];
        if (!$audiences) {
            return $names;
        }
        $cohortids = [];
        $userids = [];
        foreach ($audiences as $audience) {
            $cohortids = array_merge($cohortids, $audience->cohortids);
            // Only the people a row names are read.
            $userids = array_merge($userids, array_slice($audience->userids, 0, self::NAMED));
        }
        foreach (role_fix_names(get_all_roles(), \context_system::instance(), ROLENAME_ORIGINAL) as $role) {
            $names[assignment_store::ROLE][(int) $role->id] = self::plain($role->localname);
        }
        if ($cohortids) {
            foreach ($DB->get_records_list('cohort', 'id', array_unique($cohortids), '', 'id, name') as $cohort) {
                $names[assignment_store::COHORT][(int) $cohort->id] = self::plain(format_string(
                    $cohort->name,
                    true,
                    ['context' => \context_system::instance()]
                ));
            }
        }
        if ($userids) {
            $fields = \core_user\fields::for_name()->get_sql('', false, '', '', false)->selects;
            foreach ($DB->get_records_list('user', 'id', array_unique($userids), '', 'id, deleted, ' . $fields) as $user) {
                if (!$user->deleted) {
                    $names[assignment_store::USER][(int) $user->id] = fullname($user);
                }
            }
        }
        return $names;
    }

    /**
     * A text Moodle made ready for a page, as the plain text a script writes into the page by itself.
     *
     * @param string $html The text, with its special characters written for HTML.
     * @return string The text as people read it.
     */
    private static function plain(string $html): string {
        return html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
}
