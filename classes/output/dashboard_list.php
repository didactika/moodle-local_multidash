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
use local_multidash\audience\type\registry;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;

/**
 * The rows of a list of dashboards, a page at a time, as the web services give them to the script that draws the list: the
 * dashboards of the site, the ones a person made, or every dashboard for whoever looks after them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_list {
    /** @var int Most rules of who can see a dashboard a row names; the rest are told as a number. */
    private const NAMED = 3;

    /** @var int[] The sizes of page of the lists, which the server pages; the first one is the default. */
    public const PAGE_SIZES = [12, 24, 48, 96];

    /** @var string[][] The filters of each list: by status in the list of the site, by owner in the list of every dashboard. */
    public const FILTERS = [
        access::SCOPE_SITE => ['enabled', 'disabled'],
        access::SCOPE_OWN => [],
        access::SCOPE_ALL => ['site', 'own'],
    ];

    /**
     * A page of a list, searched and filtered by the server, which never reads more than the page: the dashboards of the site,
     * the ones a person made, or every dashboard.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @param int $userid Id of the person who asks.
     * @param string $search The words searched for in the name, the description or, in the list of every dashboard, the name of
     *     the owner; empty for all.
     * @param string $filter One of the FILTERS of the list, or an empty text for every dashboard.
     * @param int $page The page asked for, counted from 0; one past the last gives the last.
     * @param int $perpage One of PAGE_SIZES; any other size gives the first one.
     * @return array rows, total (how many match), page (the page given), counts (how many match each filter, the empty one
     *     being every dashboard), exportable (whether the list has a dashboard the person may download) and exportpeople
     *     (whether that download holds data of people).
     */
    public function page(string $scope, int $userid, string $search, string $filter, int $page, int $perpage): array {
        $store = new store();
        $filters = self::FILTERS[$scope] ?? [];
        $perpage = in_array($perpage, self::PAGE_SIZES, true) ? $perpage : self::PAGE_SIZES[0];
        $filter = in_array($filter, $filters, true) ? $filter : '';
        $counts = $store->count_matching($scope, $userid, $search);
        $total = $counts[$filter];
        $page = min(max(0, $page), max(0, (int) ceil($total / $perpage) - 1));
        $dashboards = $total === 0 ? [] : $store->matching($scope, $userid, $search, $filter, $page * $perpage, $perpage);
        $exportable = $this->exportable($scope, $userid);
        return [
            'rows' => $this->build($dashboards, $scope, $userid),
            'total' => $total,
            'page' => $page,
            'counts' => array_map(
                static fn(string $name): array => ['filter' => $name, 'count' => $counts[$name]],
                ['', ...$filters]
            ),
            'exportable' => $exportable,
            'exportpeople' => $exportable && $scope === access::SCOPE_SITE && (new assignment_store())->site_has_people(),
        ];
    }

    /**
     * Whether a list has a dashboard the person may download, which the button that downloads the whole list needs: any
     * dashboard but the one of Moodle, for whoever may change them. The list of every dashboard is not downloaded.
     *
     * @param string $scope One of the scopes of {@see access}.
     * @param int $userid Id of the person who asks.
     * @return bool
     */
    private function exportable(string $scope, int $userid): bool {
        global $DB;

        if ($scope === access::SCOPE_SITE) {
            return access::can_manage_site($userid) && $DB->record_exists_select(store::TABLE, 'ownerid IS NULL AND standard = 0');
        }
        if ($scope === access::SCOPE_OWN) {
            return access::can_manage_own($userid) && $DB->record_exists(store::TABLE, ['ownerid' => $userid]);
        }
        return false;
    }

    /**
     * The rows of some dashboards, with what each row shows read once for all of them.
     *
     * @param dashboard[] $dashboards The dashboards, in the order of the list.
     * @param string $scope One of the scopes of {@see access}.
     * @param int $userid Id of the person who asks.
     * @return array[]
     */
    private function build(array $dashboards, string $scope, int $userid): array {
        $ids = array_values(array_map(static fn(dashboard $dashboard): int => $dashboard->id, $dashboards));
        $assignments = new assignment_store();
        $audiences = $scope === access::SCOPE_OWN ? [] : $assignments->for_dashboards($ids);
        $people = $scope === access::SCOPE_SITE ? array_flip($assignments->with_people($ids)) : [];
        $names = $this->names($audiences);
        $owners = $scope === access::SCOPE_ALL ? $this->owners($dashboards) : [];
        $counts = (new block_pages())->counts($dashboards);

        $rows = [];
        foreach ($dashboards as $dashboard) {
            $owner = $owners[$dashboard->ownerid] ?? null;
            $others = $owner !== null && $dashboard->ownerid !== $userid;
            $rows[] = $this->row(
                $dashboard,
                $audiences[$dashboard->id] ?? new audience(),
                $names,
                $owner['name'] ?? '',
                $counts[$dashboard->subpage()] ?? 0
            ) + [
                'others' => $others,
                'notifiable' => $others && !$owner['suspended'],
                'people' => isset($people[$dashboard->id]),
            ];
        }
        return $rows;
    }

    /**
     * One row.
     *
     * @param dashboard $dashboard The dashboard.
     * @param audience $audience Who can see it.
     * @param array[] $names The names of the targets, by kind of audience and id.
     * @param string $owner The name of the person it belongs to, when the list shows it.
     * @param int $blocks How many blocks it has.
     * @return array
     */
    private function row(dashboard $dashboard, audience $audience, array $names, string $owner, int $blocks): array {
        $rules = [];
        foreach ($audience->rules as $type => $ids) {
            $kind = registry::get($type);
            foreach ($ids as $id) {
                if ($kind && isset($names[$type][$id])) {
                    $rules[] = ['type' => $type, 'typelabel' => $kind->label(), 'label' => $names[$type][$id]];
                }
            }
        }
        $site = $dashboard->is_site();
        $standard = $dashboard->is_standard();
        // The dashboard of Moodle is edited where Moodle edits the dashboard everyone starts with.
        $editurl = $standard
            ? (has_capability('moodle/my:configsyspages', \context_system::instance()) ? new \moodle_url('/my/indexsys.php') : null)
            : (access::can_edit($dashboard) ? new \moodle_url('/local/multidash/view.php', ['id' => $dashboard->id, 'edit' => 1,
                'sesskey' => sesskey()]) : null);

        return [
            'id' => $dashboard->id,
            'name' => self::plain($dashboard->display_name()),
            'description' => self::plain($dashboard->display_description()),
            'layoutlabel' => $standard ? get_string('layout_standard', 'local_multidash') : $dashboard->layout->label(),
            'enabled' => $dashboard->enabled,
            'site' => $site,
            'standard' => $standard,
            'owner' => $owner,
            'blocks' => $blocks,
            'everyone' => $standard || $audience->everyone(),
            'audience' => $standard || $audience->everyone() ? [] : array_slice($rules, 0, self::NAMED),
            'audiencemore' => $standard || $audience->everyone() ? 0 : max(0, count($rules) - self::NAMED),
            'modified' => userdate($dashboard->timemodified, get_string('strftimedatetimeshort', 'langconfig')),
            'canedit' => $editurl !== null,
            'candelete' => access::can_delete($dashboard),
            'canassign' => $site && !$standard && access::can_assign(),
            'cantoggle' => access::can_toggle($dashboard),
            'canduplicate' => access::can_edit($dashboard),
            'viewurl' => ($standard ? $dashboard::standard_url()
                : new \moodle_url('/local/multidash/view.php', ['id' => $dashboard->id]))->out(false),
            'editurl' => $editurl ? $editurl->out(false) : '',
        ];
    }

    /**
     * What the targets of the rules are called, read once for every row.
     *
     * @param audience[] $audiences Who can see each dashboard.
     * @return array[] Name by id, for each kind of audience.
     */
    private function names(array $audiences): array {
        $ids = [];
        foreach ($audiences as $audience) {
            foreach ($audience->rules as $type => $targets) {
                // Only the rules a row names are read.
                $ids[$type] = array_merge($ids[$type] ?? [], array_slice($targets, 0, self::NAMED));
            }
        }
        $names = [];
        foreach ($ids as $type => $targets) {
            $kind = registry::get($type);
            $names[$type] = $kind ? $kind->target_names(array_values(array_unique($targets))) : [];
        }
        return $names;
    }

    /**
     * The people some dashboards belong to, read once for every row; the deleted ones are left out.
     *
     * @param dashboard[] $dashboards The dashboards.
     * @return array[] Name and whether the account is suspended, by id of the person.
     */
    private function owners(array $dashboards): array {
        global $DB;

        $ids = array_filter(array_map(static fn(dashboard $dashboard): ?int => $dashboard->ownerid, $dashboards));
        if (!$ids) {
            return [];
        }
        $fields = \core_user\fields::for_name()->get_sql('', false, '', '', false)->selects;
        $owners = [];
        $ids = array_values(array_unique($ids));
        foreach ($DB->get_records_list('user', 'id', $ids, '', 'id, deleted, suspended, ' . $fields) as $person) {
            if (!$person->deleted) {
                $owners[(int) $person->id] = ['name' => fullname($person), 'suspended' => (bool) $person->suspended];
            }
        }
        return $owners;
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
