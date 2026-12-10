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
 * What the templates of a list draw: the page, the table of a page of rows, its pager and what it says when it is empty.
 *
 * @module     local_multidash/list/view
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {FILTERS} from './listing';

/** The icon and the colour of the tile of each filter. */
const TILES = {
    '': {icon: 'i/dashboard', tone: 'primary'},
    site: {icon: 'i/dashboard', tone: 'info'},
    own: {icon: 'i/user', tone: 'success'},
    enabled: {icon: 't/hide', tone: 'success'},
    disabled: {icon: 't/show', tone: 'secondary'},
};

/** How many badges of who sees a dashboard a row shows before it counts the rest. */
const SHOWN = 3;

/** The icon and colour of the kinds of audience Moodle has; the kinds other plugins add take the last ones. */
const KINDS = {
    all: {icon: 'i/users', tone: 'primary'},
    role: {icon: 'i/assignroles', tone: 'info'},
    cohort: {icon: 'i/cohort', tone: 'success'},
    user: {icon: 'i/user', tone: 'warning'},
};
const OTHER = {icon: 'i/users', tone: 'secondary'};

/**
 * Where a dashboard, or every dashboard of the list the person may change, is downloaded.
 *
 * @param {Object} props What the server gave the list.
 * @param {Object} [row] The dashboard, or nothing for the whole list.
 * @returns {string} The address, or an empty text when the list has no download.
 */
export const exportUrl = (props, row) => (props.urls.export
    ? `${props.urls.export}&${row ? `id=${row.id}` : `scope=${props.scope}`}` : '');

/**
 * The page of a list.
 *
 * @param {Object} props What the server gave the list.
 * @param {function} text The texts of the page.
 * @returns {Object}
 */
export const page = (props, text) => {
    const {scope, urls} = props;
    const filters = FILTERS[scope];
    return {
        uniqid: `lmd${Math.random().toString(36).slice(2, 8)}`,
        scope,
        icon: scope === 'all' ? 'i/report' : 'i/dashboard',
        subtitle: text(`list_subtitle_${scope}`),
        homeurl: urls.home ?? '',
        homelabel: text('back_to_dashboard'),
        canimport: props.canimport,
        importlabel: text('action_import'),
        exporturl: exportUrl(props),
        exportlabel: text('action_export_all'),
        createurl: urls.create ?? '',
        createlabel: text('new_dashboard'),
        hastiles: filters.length > 0,
        tileslabel: text(`filter_label_${scope}`),
        tiles: ['', ...filters].map((filter) => ({
            key: filter || 'all',
            value: filter,
            tone: TILES[filter].tone,
            icon: TILES[filter].icon,
            label: filter ? text(`filter_${filter}`) : text('core_all'),
            hint: text(`tile_hint_${filter || 'all'}`),
            count: 0,
        })),
        searchlabel: text(`filter_name_${scope}`),
        clearsearchlabel: text('filter_clear'),
        resetlabel: text('filters_reset'),
    };
};

/**
 * Who sees a dashboard, told in a few soft badges, each in the colour of its kind, with the rest as a number.
 *
 * @param {Object} row The row.
 * @param {function} text The texts of the page.
 * @returns {Object}
 */
const audience = (row, text) => {
    const more = Math.max(0, row.audience.length - SHOWN) + row.audiencemore;
    return {
        everyone: row.everyone,
        alllabel: text('audience_all_badge'),
        nobody: !row.everyone && row.audience.length === 0,
        nobodylabel: text('audience_nobody'),
        badges: row.audience.slice(0, SHOWN).map((item) => ({...(KINDS[item.type] ?? OTHER), label: item.label,
            typelabel: item.typelabel})),
        hasmore: more > 0,
        morelabel: text('audience_more', more),
        moretitle: text('audience_more_title', more),
    };
};

/**
 * The table of a page of rows.
 *
 * @param {Object} props What the server gave the list.
 * @param {Array} rows The rows of the page, in the order they are shown.
 * @param {Object} flags Whether the rows can be put in another order now and whether a change is on its way.
 * @param {boolean} flags.sortable Whether the list is neither searched nor filtered.
 * @param {boolean} flags.busy Whether a change is on its way.
 * @param {function} text The texts of the page.
 * @returns {Object}
 */
export const table = (props, rows, flags, text) => {
    const {scope} = props;
    return {
        isall: scope === 'all',
        isown: scope === 'own',
        caption: text(`list_caption_${scope}`),
        labels: {
            order: text('col_order'),
            name: text('core_name'),
            owner: text('col_owner'),
            layout: text('col_layout'),
            blocks: text('col_blocks'),
            audience: text('col_audience'),
            status: text('core_status'),
            modified: text('col_modified'),
            actions: text('core_actions'),
        },
        rows: rows.map((row) => ({
            ...row,
            ...audience(row, text),
            standardlabel: text('badge_standard'),
            initial: row.owner.trim().charAt(0).toUpperCase(),
            ownersite: text('owner_site'),
            owneronly: text('audience_owner_only'),
            statustone: row.enabled ? 'success' : 'secondary',
            statuslabel: text(row.enabled ? 'status_enabled' : 'status_disabled'),
            draglabel: text('action_drag', row.name),
            handledisabled: flags.busy || !flags.sortable || rows.length < 2,
            editurl: row.canedit ? row.editurl : '',
            editlabel: `${text('action_edit')}: ${row.name}`,
            previewlabel: `${text('action_preview')}: ${row.name}`,
            canaudience: row.site && row.canassign,
            audiencelabel: `${text('action_audience')}: ${row.name}`,
            deletelabel: `${text('action_delete')}: ${row.name}`,
            menulabel: `${text('row_more')}: ${row.name}`,
            toggleicon: row.enabled ? 't/hide' : 't/show',
            toggletone: row.enabled ? 'secondary' : 'success',
            togglelabel: text(row.enabled ? 'action_disable' : 'action_enable'),
            duplicatelabel: text('action_duplicate'),
            rowexporturl: row.canedit && !row.standard ? exportUrl(props, row) : '',
            exportlabel: text('action_export'),
            menudeletelabel: text('action_delete'),
        })),
    };
};

/**
 * The foot of a list: the size of the page, the rows shown and the four arrows.
 *
 * @param {number} at The page, counted from 0.
 * @param {number} perpage Rows on a page, 0 for all of them.
 * @param {number} total How many rows answer to the list.
 * @param {function} text The texts of the page.
 * @param {number[]} options The sizes of page the list offers, 0 being every row; a list the server pages has no 0.
 * @returns {Object}
 */
export const pager = (at, perpage, total, text, options) => {
    const size = perpage > 0 ? perpage : Math.max(total, 1);
    const hasall = options.includes(0);
    // Only the sizes smaller than the list are offered, besides all of it, and the select always shows one of them. A list
    // without all of it offers every size and shows the one it has.
    const shown = hasall && (perpage === 0 || perpage >= total) ? 0 : perpage;
    const last = perpage > 0 ? Math.max(0, Math.ceil(total / perpage) - 1) : 0;
    return {
        empty: total === 0,
        perpagelabel: text('pagination_per_page'),
        shownlabel: shown ? String(shown) : text('pagination_all'),
        sizes: options.filter((option) => !hasall || option === 0 || option < total).map((option) => ({
            value: option,
            label: option ? String(option) : text('pagination_all'),
            active: option === shown,
        })),
        from: total === 0 ? 0 : at * size + 1,
        to: Math.min(total, (at + 1) * size),
        oflabel: text('pagination_of', total),
        pageslabel: text('pagination_label'),
        arrows: [
            {icon: 't/angles-left', label: text('pagination_first'), to: 0, off: at === 0},
            {icon: 'i/previous', label: text('pagination_previous'), to: at - 1, off: at === 0},
            {icon: 'i/next', label: text('pagination_next'), to: at + 1, off: at >= last},
            {icon: 't/angles-right', label: text('pagination_last'), to: last, off: at >= last},
        ],
    };
};

/**
 * What a list says when it has nothing to show.
 *
 * @param {string} scope The list.
 * @param {boolean} narrowed Whether it is searched or filtered.
 * @param {function} text The texts of the page.
 * @returns {Object}
 */
export const empty = (scope, narrowed, text) => ({
    icon: narrowed ? 'a/search' : 'i/dashboard',
    message: text(narrowed ? 'no_dashboards_filtered' : `no_dashboards_${scope}`),
    action: narrowed ? text('filters_reset') : '',
});
