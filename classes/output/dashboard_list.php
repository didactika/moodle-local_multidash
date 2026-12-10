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
 * The rows of a list of dashboards, as the page and the web services give them to the script that draws the list: the
 * dashboards of the site, the ones a person made, or every dashboard for whoever looks after them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_list {
    /** @var int Most rules of who can see a dashboard a row names; the rest are told as a number. */
    private const NAMED = 3;

    /** @var int[] The sizes of page of the list of every dashboard, which the server pages; the first one is the default. */
    public const PAGE_SIZES = [12, 24, 48, 96];

    /** @var string[] The filters of the list of every dashboard: the ones of the site and the ones people made. */
    public const FILTERS = ['site', 'own'];

    /**
     * The rows of the list of the dashboards of the site or of the ones a person made. Each list is whole: the dashboards
     * of the site are the few the people who manage them make, and a person's own are theirs alone.
     *
     * @param string $scope The scope of the list: the site or the person's own.
     * @param int $userid Id of the person who asks.
     * @return array[]
     */
    public function rows(string $scope, int $userid): array {
        if ($scope === access::SCOPE_ALL) {
            throw new \coding_exception('The list of every dashboard is read a page at a time.');
        }
        $store = new store();
        $dashboards = $scope === access::SCOPE_SITE ? $store->site_dashboards() : $store->owned_by($userid);
        return $this->build($dashboards, $scope);
    }

    /**
     * A page of the list of every dashboard, searched and filtered by the server, which never reads more than the page.
     *
     * @param string $search The text searched for in the name, the description or the name of the owner; empty for all.
     * @param string $filter One of FILTERS, or an empty text for every dashboard.
     * @param int $page The page asked for, counted from 0; one past the last gives the last.
     * @param int $perpage One of PAGE_SIZES; any other size gives the first one.
     * @return array rows, total (how many match), page (the page given) and counts (how many match each filter, the
     * empty one being every dashboard).
     */
    public function page(string $search, string $filter, int $page, int $perpage): array {
        $store = new store();
        $perpage = in_array($perpage, self::PAGE_SIZES, true) ? $perpage : self::PAGE_SIZES[0];
        $filter = in_array($filter, self::FILTERS, true) ? $filter : '';
        $counts = $store->count_matching($search);
        $counts[''] = $counts['site'] + $counts['own'];
        $total = $counts[$filter];
        $page = min(max(0, $page), max(0, (int) ceil($total / $perpage) - 1));
        $dashboards = $total === 0 ? [] : $store->matching(
            $search,
            $filter !== 'own',
            $filter !== 'site',
            $page * $perpage,
            $perpage
        );
        return [
            'rows' => $this->build($dashboards, access::SCOPE_ALL),
            'total' => $total,
            'page' => $page,
            'counts' => array_map(
                static fn(string $name): array => ['filter' => $name, 'count' => $counts[$name]],
                ['', ...self::FILTERS]
            ),
        ];
    }

    /**
     * The rows of some dashboards, with what each row shows read once for all of them.
     *
     * @param dashboard[] $dashboards The dashboards, in the order of the list.
     * @param string $scope One of the scopes of {@see access}.
     * @return array[]
     */
    private function build(array $dashboards, string $scope): array {
        $ids = array_values(array_map(static fn(dashboard $dashboard): int => $dashboard->id, $dashboards));
        $audiences = $scope === access::SCOPE_OWN ? [] : (new assignment_store())->for_dashboards($ids);
        $names = $this->names($audiences);
        $owners = $scope === access::SCOPE_ALL ? $this->owners($dashboards) : [];
        $counts = (new block_pages())->counts($dashboards);

        $rows = [];
        foreach ($dashboards as $dashboard) {
            $rows[] = $this->row(
                $dashboard,
                $audiences[$dashboard->id] ?? new audience(),
                $names,
                $owners[$dashboard->ownerid] ?? '',
                $counts[$dashboard->subpage()] ?? 0
            );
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
     * What the owners of some dashboards are called.
     *
     * @param dashboard[] $dashboards The dashboards.
     * @return string[] Name by id of the person.
     */
    private function owners(array $dashboards): array {
        $ids = array_filter(array_map(static fn(dashboard $dashboard): ?int => $dashboard->ownerid, $dashboards));
        return $ids ? (new \local_multidash\audience\type\user())->target_names(array_values(array_unique($ids))) : [];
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
