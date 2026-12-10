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
 * A list of dashboards people work on: the ones of the site, the ones the person made, or every one, for whoever looks after
 * them all.
 *
 * The page writes an element with everything the list shows and a placeholder in the shape of the list; the module
 * local_multidash/list/index draws the list in its place with the templates of the plugin, filters and pages it in the browser
 * and asks the web services of the plugin for what changes.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class manage_page {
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

    /** @var array[]|null The rows of the list, read once. */
    private ?array $rows = null;

    /**
     * The rows of the list, read once for the module and its placeholder. The list of every dashboard is paged by the
     * server, so the module asks for the page the address names and the page has none.
     *
     * @return array[]
     */
    private function rows(): array {
        global $USER;

        $this->rows ??= $this->paged() ? [] : (new dashboard_list())->rows($this->scope, (int) $USER->id);
        return $this->rows;
    }

    /**
     * Whether the server searches, filters and pages the list: the list of every dashboard, which grows with the people.
     *
     * @return bool
     */
    private function paged(): bool {
        return $this->scope === access::SCOPE_ALL;
    }

    /**
     * What the placeholder of the list draws while the module loads, so it has the shape of the list: how many tiles
     * of filters, how many rows on the first page and which columns.
     *
     * @return array tiles, rows, handle (whether the rows have a handle to drag them), audience (whether the list says who
     * sees each dashboard), create (whether the head has the button that makes one).
     */
    public function skeleton(): array {
        return [
            'tiles' => [access::SCOPE_SITE => 3, access::SCOPE_OWN => 0, access::SCOPE_ALL => 3][$this->scope] ?? 0,
            'rows' => $this->paged() ? dashboard_list::PAGE_SIZES[0] : min(count($this->rows()), self::PERPAGE_OPTIONS[0]),
            'handle' => $this->scope !== access::SCOPE_ALL,
            'audience' => $this->scope !== access::SCOPE_OWN,
            'create' => $this->scope !== access::SCOPE_ALL,
        ];
    }

    /**
     * What the list shows and the places it links to.
     *
     * @return array
     */
    public function props(): array {
        $urls = [];
        if ($this->scope !== access::SCOPE_ALL) {
            $urls['create'] = (new \moodle_url('/local/multidash/edit.php', ['scope' => $this->scope]))->out(false);
            $urls['export'] = (new \moodle_url('/local/multidash/export.php', ['sesskey' => sesskey()]))->out(false);
        }
        if ($this->scope === access::SCOPE_OWN) {
            $urls['home'] = (new \moodle_url('/local/multidash/view.php'))->out(false);
        }
        return [
            'scope' => $this->scope,
            'canimport' => access::can_import($this->scope),
            'strings' => page_text::strings(),
            'rows' => $this->rows(),
            'paged' => $this->paged(),
            'urls' => (object) $urls,
            'perpageoptions' => $this->paged() ? dashboard_list::PAGE_SIZES : self::PERPAGE_OPTIONS,
        ];
    }

    /**
     * Draw the page: the element the module draws the list in, holding the placeholder until it does.
     *
     * @return string The HTML.
     */
    public function render(): string {
        global $PAGE;

        $PAGE->requires->js_call_amd('local_multidash/list/index', 'init', ['[data-region="local_multidash-list"]']);
        return \html_writer::div(self::placeholder($this->skeleton()), '', [
            'data-region' => 'local_multidash-list',
            'data-props' => json_encode($this->props()),
        ]);
    }

    /**
     * The placeholder of a list: the head, the tiles, the toolbar and the rows of its first page, as grey bars that glow while
     * the page loads.
     *
     * @param array $skeleton The shape of the list, as {@see self::skeleton()} gives it.
     * @return string The HTML.
     */
    private static function placeholder(array $skeleton): string {
        // Every bar shrinks with its box, as the text it stands for wraps.
        $bar = static fn(string $width, string $class = '', string $height = '') => '<span class="placeholder mw-100 ' . $class
            . '" style="width:' . $width . ($height !== '' ? ';height:' . $height : '') . '"></span>';
        $box = static fn(string $size, string $class = '') => $bar($size, 'd-inline-block flex-shrink-0 ' . $class, $size);

        $head = '<header data-region="page-header" class="d-flex flex-column gap-3 pb-3 border-bottom">'
            . '<div class="d-flex flex-wrap align-items-center justify-content-between gap-3">'
            . '<div class="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">' . $box('3.25rem', 'rounded-3')
            . '<span class="d-flex flex-column flex-grow-1 gap-2">' . $bar('24rem', 'd-block') . $bar('15rem', 'd-block')
            . '</span></div>'
            . ($skeleton['create'] ? $bar('9.5rem', 'd-inline-block rounded-2', '2.375rem') : '') . '</div></header>';

        $tiles = '';
        if ($skeleton['tiles'] > 0) {
            $tile = '<div class="col" style="min-width:0"><div class="card h-100">'
                . '<div class="card-body d-flex align-items-center gap-3 overflow-hidden">'
                . $box('2.5rem', 'rounded-3 d-none d-md-inline-block')
                . '<span class="d-flex flex-column flex-grow-1 gap-2">' . $bar('2rem', 'd-block placeholder-lg')
                . $bar('5rem', 'd-block') . $bar('9rem', 'd-none d-lg-block placeholder-sm') . '</span></div></div></div>';
            $tiles = '<div class="row g-3" data-region="tiles">' . str_repeat($tile, $skeleton['tiles']) . '</div>';
        }

        $toolbar = '<div class="table-toolbar"><div class="table-toolbar-start">'
            . $bar('18rem', 'd-inline-block rounded-pill mw-100', '2.375rem') . '</div><div class="table-toolbar-end">'
            . $box('2.375rem', 'rounded-3') . '</div></div>';

        $cell = static fn(string $content, string $class = '') => '<td class="' . $class . '">' . $content . '</td>';
        $row = '<tr>'
            . ($skeleton['handle'] ? $cell($box('1rem'), 'table-handle') : '')
            . '<th scope="row" class="text-start"><span class="d-flex flex-column">' . $bar('min(9rem, 30vw)')
            . $bar('min(14rem, 45vw)') . '</span></th>'
            . ($skeleton['audience'] ? $cell($bar('6rem', 'rounded-pill'), 'd-none d-md-table-cell')
                . $cell($bar('4.5rem', 'rounded-pill'), 'd-none d-sm-table-cell') : '')
            . $cell('<span></span><span class="placeholder"></span><span class="placeholder"></span><span class="placeholder">'
                . '</span>', 'table-actions')
            . '</tr>';
        $table = $skeleton['rows'] > 0
            ? '<div data-region="tablewrap" class="table-responsive"><table class="table"><tbody>'
                . str_repeat($row, $skeleton['rows']) . '</tbody></table></div>'
            : '<div class="d-flex flex-column align-items-center gap-2 p-5">' . $box('3.5rem', 'rounded-3')
                . $bar('12rem', 'd-block') . '</div>';

        return '<div class="lmd d-grid gap-3 placeholder-glow" style="grid-template-columns:minmax(0, 1fr)" aria-hidden="true">'
            . $head . $tiles
            . '<div class="card">' . $toolbar . $table . '</div></div>'
            . '<span class="visually-hidden" role="status">' . get_string('loading', 'local_multidash') . '</span>';
    }
}
