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
 * Every web service call of a list of dashboards. Each change answers with the rows of the list it was made in, so the list is
 * drawn again with what the server has.
 *
 * @module     local_multidash/list/services
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Ajax from 'core/ajax';

/**
 * Call one web service of the plugin and read the rows it answers with.
 *
 * @param {string} methodname Name of the web service function.
 * @param {Object} args Arguments.
 * @returns {Promise<Array>} The rows of the list.
 */
const rows = (methodname, args) => Ajax.call([{methodname, args}])[0].then((result) => result.rows);

/**
 * Enable or disable a dashboard.
 *
 * @param {number} id Id of the dashboard.
 * @param {boolean} enabled Whether people can use it.
 * @returns {Promise<Array>}
 */
export const setEnabled = (id, enabled) => rows('local_multidash_set_enabled', {id, enabled});

/**
 * Move a dashboard one place in its list.
 *
 * @param {number} id Id of the dashboard.
 * @param {number} direction -1 to move it up, 1 to move it down.
 * @returns {Promise<Array>}
 */
export const moveDashboard = (id, direction) => rows('local_multidash_move_dashboard', {id, direction});

/**
 * Copy a dashboard, with its blocks.
 *
 * @param {number} id Id of the dashboard.
 * @returns {Promise<Array>}
 */
export const duplicateDashboard = (id) => rows('local_multidash_duplicate_dashboard', {id});

/**
 * Delete a dashboard, with its blocks.
 *
 * @param {number} id Id of the dashboard.
 * @returns {Promise<Array>}
 */
export const deleteDashboard = (id) => rows('local_multidash_delete_dashboard', {id});
