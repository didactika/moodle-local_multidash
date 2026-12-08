/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every web service call of the pages of the plugin, in one place. Each change answers with the rows of the list it was made in,
 * so the list is drawn again with what the server has.
 *
 * @module     local_multidash/services/api
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {fetchOne} from '@moodle/lms/core/ajax';
import {toRows} from '../lib/rows';
import type {DashboardRow, Scope, ServerRow} from '../types';

/**
 * Call one web service of the plugin and read the rows it answers with.
 *
 * @param methodname Name of the web service function.
 * @param args Arguments.
 * @returns The rows of the list.
 */
const rows = async(methodname: string, args: Record<string, unknown>): Promise<DashboardRow[]> => {
    const result = await fetchOne<{rows: ServerRow[]}>({methodname, args});
    return toRows(result.rows);
};

/**
 * The dashboards of a list.
 *
 * @param scope The list: the dashboards of the site or the ones the person made.
 * @returns Its rows.
 */
export const getDashboards = (scope: Scope): Promise<DashboardRow[]> => rows('local_multidash_get_dashboards', {scope});

/**
 * Enable or disable a dashboard.
 *
 * @param id Id of the dashboard.
 * @param enabled Whether people can use it.
 * @returns The rows of its list.
 */
export const setEnabled = (id: number, enabled: boolean): Promise<DashboardRow[]> =>
    rows('local_multidash_set_enabled', {id, enabled});

/**
 * Move a dashboard one place in its list.
 *
 * @param id Id of the dashboard.
 * @param direction -1 to move it up, 1 to move it down.
 * @returns The rows of its list.
 */
export const moveDashboard = (id: number, direction: -1 | 1): Promise<DashboardRow[]> =>
    rows('local_multidash_move_dashboard', {id, direction});

/**
 * Copy a dashboard, with its blocks.
 *
 * @param id Id of the dashboard.
 * @returns The rows of its list.
 */
export const duplicateDashboard = (id: number): Promise<DashboardRow[]> => rows('local_multidash_duplicate_dashboard', {id});

/**
 * Delete a dashboard, with its blocks.
 *
 * @param id Id of the dashboard.
 * @returns The rows of its list.
 */
export const deleteDashboard = (id: number): Promise<DashboardRow[]> => rows('local_multidash_delete_dashboard', {id});
