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
 * What a list asks for: its search, its filter, the size of its page and the page, read from the address and written back to
 * it. The server answers with the rows of that page.
 *
 * @module     local_multidash/list/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The filters of each list: by status in the list of the site, by owner in the list of every dashboard. */
export const FILTERS = {site: ['enabled', 'disabled'], own: [], all: ['site', 'own']};

/** Every filter a list can have. */
const STATUSES = ['enabled', 'disabled', 'site', 'own'];

/**
 * What a list asks for.
 *
 * @typedef {Object} ListState
 * @property {string} query The search.
 * @property {string} status The filter, or an empty text for every row.
 * @property {number} perpage Rows on a page.
 * @property {number} page The page, counted from 0.
 */

/**
 * Read what the list asks for from the address of the page.
 *
 * @param {string} search The query of the address.
 * @param {number} perpage The size of page when the address says none.
 * @param {number[]} options The sizes of page that can be chosen.
 * @returns {ListState}
 */
export const parseState = (search, perpage, options) => {
    const params = new URLSearchParams(search);
    const asked = Number(params.get('perpage'));
    const page = Number(params.get('page'));
    const status = params.get('status') ?? '';
    return {
        query: params.get('q') ?? '',
        status: STATUSES.includes(status) ? status : '',
        perpage: params.has('perpage') && options.includes(asked) ? asked : perpage,
        page: Number.isInteger(page) && page > 0 ? page : 0,
    };
};

/**
 * The query of the address for what the list asks for, keeping the parameters that are not of the list.
 *
 * @param {ListState} state What the list asks for.
 * @param {number} perpage The size of page the address leaves out.
 * @param {string} [search] The query of the address now.
 * @returns {string}
 */
export const stateQuery = (state, perpage, search = '') => {
    const params = new URLSearchParams(search);
    const put = (name, value) => (value ? params.set(name, value) : params.delete(name));
    put('q', state.query);
    put('status', state.status);
    put('perpage', state.perpage !== perpage ? String(state.perpage) : '');
    put('page', state.page > 0 ? String(state.page) : '');
    const text = params.toString();
    return text ? '?' + text : '';
};
