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

/**
 * The parts of a list of dashboards that the module looks for.
 *
 * @module     local_multidash/list/selectors
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    regions: {
        rows: '[data-region="rows"]',
        table: '[data-region="tablewrap"] > table',
        tablewrap: '[data-region="tablewrap"]',
        empty: '[data-region="empty"]',
        emptyMessage: '[data-region="empty-message"]',
        pagerHolder: '[data-region="pager-holder"]',
        statusLabel: '[data-region="status-label"]',
    },
    actions: {
        search: '[data-action="search"]',
        clearSearch: '[data-action="clear-search"]',
        clearStatus: '[data-action="clear-status"]',
        reset: '[data-action="reset"]',
        toggleMenu: '[data-action="toggle-menu"]',
        status: '[data-action="status"]',
        perpage: '[data-action="perpage"]',
        page: '[data-action="page"]',
        move: '[data-action="move"]',
        toggle: '[data-action="toggle"]',
        duplicate: '[data-action="duplicate"]',
        remove: '[data-action="delete"]',
    },
    menu: '[data-menu]',
    openMenu: '[data-menu] > .dropdown-menu.show',
    row: 'tr[data-id]',
};
