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
     * What the placeholder of the list draws while the module loads, so it has the shape of the list: how many chips
     * of filters, how many rows on the first page and which columns.
     *
     * @return array chips, rows, handle (whether the rows have a handle to drag them), audience (whether the list says who
     * sees each dashboard), create (whether the head has the button that makes one).
     */
    public function skeleton(): array {
        return [
            'chips' => [access::SCOPE_SITE => 3, access::SCOPE_OWN => 0, access::SCOPE_ALL => 3][$this->scope] ?? 0,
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
        global $OUTPUT, $PAGE;

        $PAGE->requires->js_call_amd('local_multidash/list/index', 'init', ['[data-region="local_multidash-list"]']);
        $placeholder = $OUTPUT->render_from_template('local_multidash/list/placeholder', self::placeholder($this->skeleton()));
        return \html_writer::div($placeholder, '', [
            'data-region' => 'local_multidash-list',
            'data-props' => json_encode($this->props()),
        ]);
    }

    /**
     * What the placeholder of a list draws, as its template takes it: the shape of the list, from {@see self::skeleton()}.
     *
     * @param array $skeleton The shape of the list.
     * @return array
     */
    private static function placeholder(array $skeleton): array {
        return [
            'create' => $skeleton['create'],
            'chips' => array_fill(0, $skeleton['chips'], (object) []),
            'hasrows' => $skeleton['rows'] > 0,
            'rows' => array_fill(0, $skeleton['rows'], (object) []),
            'handle' => $skeleton['handle'],
            'audience' => $skeleton['audience'],
        ];
    }
}
