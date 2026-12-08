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

use core\output\react_component_renderable;
use local_multidash\access;

/**
 * A list of dashboards people work on: the ones of the site, the ones the person made, or every one, for whoever looks after
 * them all.
 *
 * The page is drawn by the React component local_multidash/Dashboards, which gets everything it shows here and asks the
 * web services of the plugin for what changes.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class manage_page implements react_component_renderable, \renderable {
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
     * The React component that draws the list.
     *
     * @return string Name of the component inside the plugin.
     */
    #[\Override]
    public function get_react_component_name(): string {
        return 'local_multidash/Dashboards';
    }

    /**
     * What the list shows and the places it links to.
     *
     * @param \renderer_base $renderer Renderer.
     * @return \stdClass Properties of the component.
     */
    #[\Override]
    public function get_react_component_props(\renderer_base $renderer): \stdClass {
        global $USER;
        unset($renderer);

        $urls = [];
        if ($this->scope !== access::SCOPE_ALL) {
            $urls['create'] = (new \moodle_url('/local/multidash/edit.php', ['scope' => $this->scope]))->out(false);
        }
        if ($this->scope === access::SCOPE_OWN) {
            $urls['home'] = (new \moodle_url('/local/multidash/view.php'))->out(false);
        }
        return (object) [
            'scope' => $this->scope,
            'strings' => page_text::strings(),
            'rows' => (new dashboard_list())->rows($this->scope, (int) $USER->id),
            'urls' => (object) $urls,
            'perPageOptions' => self::PERPAGE_OPTIONS,
        ];
    }
}
