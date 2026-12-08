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

/**
 * A list of dashboards people work on: the ones of the site, or the ones the person made.
 *
 * The page is drawn by the template local_multidash/list/page with the first page of the list, and the module
 * local_multidash/list/index takes it over: it searches, filters and pages the rows in the browser and asks the web
 * services of the plugin for what changes.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class manage_page implements \renderable, \templatable {
    /** @var int[] The sizes of page that can be chosen, 0 being every row. */
    public const PERPAGE_OPTIONS = [12, 24, 48, 96, 0];

    /**
     * Describe the page.
     *
     * @param string $scope One of the scopes of {@see access}.
     */
    public function __construct(
        /** @var string One of the scopes of access. */
        private readonly string $scope,
    ) {
    }

    /**
     * What the template draws.
     *
     * @param \renderer_base $output Renderer.
     * @return array
     */
    public function export_for_template(\renderer_base $output): array {
        global $USER;
        unset($output);

        $site = $this->scope === access::SCOPE_SITE;
        $rows = (new dashboard_list())->rows($this->scope, (int) $USER->id);
        $perpage = self::PERPAGE_OPTIONS[0];
        return [
            'scope' => $this->scope,
            'site' => $site,
            'own' => !$site,
            'subtitle' => get_string('list_subtitle_' . $this->scope, 'local_multidash'),
            'caption' => get_string('list_caption_' . $this->scope, 'local_multidash'),
            'createurl' => (new \moodle_url('/local/multidash/edit.php', ['scope' => $this->scope]))->out(false),
            'homeurl' => (new \moodle_url('/local/multidash/view.php'))->out(false),
            'rowsjson' => json_encode($rows),
            'perpage' => $perpage,
            'rows' => self::page_rows($rows, $site, 0, $perpage),
            'empty' => !$rows,
            'emptymessage' => get_string('no_dashboards_' . $this->scope, 'local_multidash'),
            'pager' => self::pager(0, $perpage, count($rows)),
        ];
    }

    /**
     * The rows of one page, with what each of them can do, as the template of the rows draws them.
     *
     * @param array[] $rows Every row of the list, in its order.
     * @param bool $site Whether they are dashboards of the site.
     * @param int $page The page, counted from 0.
     * @param int $perpage Rows on a page, 0 for all of them.
     * @return array[]
     */
    private static function page_rows(array $rows, bool $site, int $page, int $perpage): array {
        $last = count($rows) - 1;
        $shown = [];
        foreach (array_slice($rows, $page * $perpage, $perpage ?: null, true) as $index => $row) {
            $shown[] = $row + [
                'site' => $site,
                'canup' => $index > 0,
                'candown' => $index < $last,
                'hasaudience' => !empty($row['audience']),
            ];
        }
        return $shown;
    }

    /**
     * The foot of the list: the size of the page, the rows shown and the four arrows.
     *
     * @param int $page The page, counted from 0.
     * @param int $perpage Rows on a page, 0 for all of them.
     * @param int $total How many rows there are.
     * @return array
     */
    private static function pager(int $page, int $perpage, int $total): array {
        $size = $perpage > 0 ? $perpage : max($total, 1);
        $lastpage = $perpage > 0 ? max(0, (int) ceil($total / $perpage) - 1) : 0;
        $sizes = [];
        foreach (self::PERPAGE_OPTIONS as $option) {
            if ($option === 0 || $option < $total) {
                $sizes[] = [
                    'value' => $option,
                    'label' => $option ? (string) $option : get_string('pagination_all', 'local_multidash'),
                    'selected' => $option === ($perpage > 0 && $perpage < $total ? $perpage : 0),
                ];
            }
        }
        $shown = array_values(array_filter($sizes, static fn(array $option): bool => $option['selected']));
        return [
            'hidden' => $total === 0,
            'sizes' => $sizes,
            'sizelabel' => $shown[0]['label'] ?? '',
            'range' => get_string('pagination_range', 'local_multidash', (object) [
                'from' => $total === 0 ? 0 : $page * $size + 1,
                'to' => min($total, ($page + 1) * $size),
                'total' => $total,
            ]),
            'first' => ['page' => 0, 'disabled' => $page === 0],
            'previous' => ['page' => $page - 1, 'disabled' => $page === 0],
            'next' => ['page' => $page + 1, 'disabled' => $page >= $lastpage],
            'last' => ['page' => $lastpage, 'disabled' => $page >= $lastpage],
        ];
    }
}
