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
 * What a person asked of a list (a search, a status, a page) and the rows that answer it. Everything is filtered and paged in
 * the browser, since a site has a handful of dashboards.
 *
 * @module     local_multidash/list/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** @type {number[]} The sizes a page of a list may have, 0 being every row at once. */
export const PAGE_SIZES = [12, 24, 48, 96, 0];

/** @type {string[]} The statuses a list can be narrowed to. */
export const STATUSES = ['enabled', 'disabled'];

/**
 * @typedef {Object} ListState
 * @property {string} query The search.
 * @property {string} status enabled, disabled, or an empty text for both.
 * @property {number} perpage Rows on a page, 0 for all of them.
 * @property {number} page The page, counted from 0.
 */

/**
 * Read what was asked from the query of an address.
 *
 * @param {string} search The query of the address.
 * @param {number} perpage Size of the page when the address does not say.
 * @returns {ListState}
 */
export const parseState = (search, perpage) => {
    const params = new URLSearchParams(search);
    const asked = Number(params.get('perpage'));
    const page = Number(params.get('page'));
    const status = params.get('status') || '';
    return {
        query: params.get('q') || '',
        status: STATUSES.includes(status) ? status : '',
        perpage: params.has('perpage') && PAGE_SIZES.includes(asked) ? asked : perpage,
        page: Number.isInteger(page) && page > 0 ? page : 0,
    };
};

/**
 * The query of an address that says what was asked, keeping the other parameters of the address.
 *
 * @param {ListState} state What was asked.
 * @param {number} perpage Size of the page when nothing is asked.
 * @param {string} search The query the address has now.
 * @returns {string} The query, with the question mark when there is any.
 */
export const stateQuery = (state, perpage, search) => {
    const params = new URLSearchParams(search);
    const put = (name, value) => (value ? params.set(name, value) : params.delete(name));
    put('q', state.query);
    put('status', state.status);
    put('perpage', state.perpage !== perpage ? String(state.perpage) : '');
    put('page', state.page > 0 ? String(state.page) : '');
    const text = params.toString();
    return text ? '?' + text : '';
};

/**
 * Whether the person narrowed the list.
 *
 * @param {ListState} state What was asked.
 * @returns {boolean}
 */
export const narrowed = (state) => state.query !== '' || state.status !== '';

/**
 * Whether a row is what was asked for.
 *
 * @param {Object} row A row as the server sends it.
 * @param {ListState} state What was asked.
 * @returns {boolean}
 */
export const matches = (row, state) => {
    if (state.status && state.status !== (row.enabled ? 'enabled' : 'disabled')) {
        return false;
    }
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) {
        return true;
    }
    const texts = [row.name, row.description, row.layoutlabel, ...(row.audience || []).map((item) => item.label)];
    const haystack = texts.join(' ').toLowerCase();
    return words.every((word) => haystack.includes(word));
};

/**
 * The rows of one page, and the page itself, which is the last one that exists when a later one was asked for.
 *
 * @param {Array} rows All the rows.
 * @param {number} page The page, counted from 0.
 * @param {number} perpage Rows on a page, 0 for all of them.
 * @returns {{rows: Array, page: number, last: number, total: number, size: number}}
 */
export const paginate = (rows, page, perpage) => {
    const size = perpage > 0 ? perpage : Math.max(1, rows.length);
    const pages = Math.max(1, Math.ceil(rows.length / size));
    const at = Math.min(Math.max(0, page), pages - 1);
    return {rows: rows.slice(at * size, (at + 1) * size), page: at, last: pages - 1, total: rows.length, size};
};

/**
 * The sizes a pager offers for a list, the ones smaller than it and all of it, and the one it shows.
 *
 * @param {number} perpage Rows per page, 0 for all of them.
 * @param {number} total How many rows there are.
 * @returns {{sizes: number[], shown: number}}
 */
export const fitPageSizes = (perpage, total) => ({
    sizes: PAGE_SIZES.filter((size) => size === 0 || size < total),
    shown: perpage > 0 && perpage < total ? perpage : 0,
});
