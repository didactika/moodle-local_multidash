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
 * Every web service call of the pages of the plugin, in one place, as Moodle keeps them in the repository module of a
 * component. The lists ask for a page at a time, which the server searches, filters and pages.
 *
 * @module     local_multidash/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Ajax from 'core/ajax';

/**
 * Call one web service of the plugin.
 *
 * @param {string} methodname Name of the web service function.
 * @param {Object} args Arguments.
 * @returns {Promise<Object>}
 */
const call = (methodname, args) => Ajax.call([{methodname, args}])[0];

/**
 * A page of a list, searched, filtered and paged by the server.
 *
 * @param {string} scope The list: site, own or all.
 * @param {{search: string, filter: string, page: number, perpage: number}} listing What the list asks for.
 * @returns {Promise<{rows: Array, total: number, page: number, counts: Array<{filter: string, count: number}>,
 *     exportable: boolean, scope: string}>}
 */
export const getPage = (scope, listing) => call('local_multidash_get_dashboards', {scope, ...listing});

/**
 * Enable or disable a dashboard.
 *
 * @param {number} id Id of the dashboard.
 * @param {boolean} enabled Whether people can use it.
 * @returns {Promise<Object>} The first page of its list.
 */
export const setEnabled = (id, enabled) => call('local_multidash_set_enabled', {id, enabled});

/**
 * Move a dashboard in its list.
 *
 * @param {number} id Id of the dashboard.
 * @param {number} places How many places: negative to move it up, positive to move it down.
 * @returns {Promise<Object>} The first page of its list.
 */
export const moveDashboard = (id, places) => call('local_multidash_move_dashboard', {id, direction: places});

/**
 * Copy a dashboard, with its blocks.
 *
 * @param {number} id Id of the dashboard.
 * @returns {Promise<Object>} The first page of its list.
 */
export const duplicateDashboard = (id) => call('local_multidash_duplicate_dashboard', {id});

/**
 * Delete a dashboard, with its blocks.
 *
 * @param {number} id Id of the dashboard.
 * @param {string} scope The list it is deleted from.
 * @param {boolean} notify Whether the owner of the personal dashboard of someone else is told.
 * @returns {Promise<Object>} The first page of the list, and noticefailed, whether the notice could not be sent.
 */
export const deleteDashboard = (id, scope, notify) => call('local_multidash_delete_dashboard', {id, scope, notify});

/**
 * Create the dashboards of a file that was uploaded and reviewed.
 *
 * @param {string} scope The list they go to.
 * @param {number} draftid The draft area of the file.
 * @param {number[]} include The places in the file of the dashboards to create.
 * @param {Object<number, number>} replacements The target chosen in place of each one this site does not have, by its ref; 0
 * leaves it out.
 * @param {boolean} enable Whether dashboards of the site are turned on at once.
 * @returns {Promise<{rows: Array, created: string[]}>} The first page of the list and the names of the new dashboards.
 */
export const importDashboards = (scope, draftid, include, replacements, enable) => call('local_multidash_import_dashboards', {
    scope,
    draftid,
    include,
    replacements: Object.entries(replacements).map(([ref, id]) => ({ref: Number(ref), id})),
    enable,
});

/**
 * Keep the sections of a dashboard. The blocks of a column or a section that is gone move to one that is left.
 *
 * @param {number} id Id of the dashboard.
 * @param {Array<{id: string, widths: number[]}>} sections The sections from top to bottom; a new one has an empty id.
 * @returns {Promise<Array<{id: string, widths: number[]}>>} The sections as they were kept.
 */
export const saveSections = async(id, sections) => (await call('local_multidash_save_sections', {id, sections})).sections;

/**
 * Keep the design of a dashboard.
 *
 * @param {number} id Id of the dashboard.
 * @param {Object} design The width of the page, the block drawer, the frame of the blocks, their spacing and the colour.
 * @returns {Promise<Object>} The design as it was kept.
 */
export const saveDesign = (id, design) => call('local_multidash_save_design', {id, ...design});

/**
 * Keep whether the dashboard a person switches to is the one they get next time.
 *
 * @param {boolean} remember Whether it is.
 * @returns {Promise<Object>}
 */
export const setRemember = (remember) => call('local_multidash_set_remember', {remember});
