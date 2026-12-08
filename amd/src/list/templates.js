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
 * The rows and the pager of a list of dashboards, drawn with the same templates the page was drawn with.
 *
 * @module     local_multidash/list/templates
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Templates from 'core/templates';
import {getString} from 'core/str';
import {fitPageSizes} from './listing';

/**
 * Draw the rows of a page.
 *
 * @param {Array} rows The rows of the page, each with its place in the whole list.
 * @param {boolean} site Whether they are dashboards of the site.
 * @returns {Promise<{html: string, js: string}>}
 */
export const renderRows = (rows, site) => Templates.renderForPromise('local_multidash/list/rows', {rows: rows.map((row) => ({
    ...row,
    site,
    hasaudience: !!(row.audience && row.audience.length),
}))});

/**
 * Draw the foot of the list.
 *
 * @param {{page: number, last: number, total: number, size: number}} paged The page shown.
 * @param {number} perpage Rows per page, 0 for all of them.
 * @returns {Promise<{html: string, js: string}>}
 */
export const renderPager = async(paged, perpage) => {
    const {sizes, shown} = fitPageSizes(perpage, paged.total);
    const all = await getString('pagination_all', 'local_multidash');
    const range = await getString('pagination_range', 'local_multidash', {
        from: paged.total === 0 ? 0 : paged.page * paged.size + 1,
        to: Math.min(paged.total, (paged.page + 1) * paged.size),
        total: paged.total,
    });
    const options = sizes.map((value) => ({value, label: value ? String(value) : all, selected: value === shown}));
    return Templates.renderForPromise('local_multidash/list/pager', {
        hidden: paged.total === 0,
        sizes: options,
        sizelabel: (options.find((option) => option.selected) || {label: ''}).label,
        range,
        first: {page: 0, disabled: paged.page === 0},
        previous: {page: paged.page - 1, disabled: paged.page === 0},
        next: {page: paged.page + 1, disabled: paged.page >= paged.last},
        last: {page: paged.last, disabled: paged.page >= paged.last},
    });
};
