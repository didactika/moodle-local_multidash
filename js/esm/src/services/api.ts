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
import type {DashboardRow, Design, Scope, Section, ServerPage, ServerRow} from '../types';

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
 * A page of a list the server searches, filters and pages: the list of every dashboard.
 *
 * @param scope The list.
 * @param listing The text searched for, the filter, the page and its size.
 * @returns The rows of the page, how many match, the page given and how many match each filter.
 */
export const getPage = async(scope: Scope, listing: {search: string; filter: string; page: number; perpage: number}):
    Promise<ServerPage> => {
    const result = await fetchOne<{rows: ServerRow[]; total: number; page: number; counts: {filter: string; count: number}[]}>({
        methodname: 'local_multidash_get_dashboards',
        args: {scope, ...listing},
    });
    return {
        rows: toRows(result.rows),
        total: result.total,
        page: result.page,
        counts: Object.fromEntries(result.counts.map((item) => [item.filter, item.count])),
    };
};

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
 * Move a dashboard in its list.
 *
 * @param id Id of the dashboard.
 * @param places How many places: negative to move it up, positive to move it down.
 * @returns The rows of its list.
 */
export const moveDashboard = (id: number, places: number): Promise<DashboardRow[]> =>
    rows('local_multidash_move_dashboard', {id, direction: places});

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
export const deleteDashboard = (id: number, scope: Scope): Promise<DashboardRow[]> =>
    rows('local_multidash_delete_dashboard', {id, scope});

/**
 * Keep the sections of a dashboard. The blocks of a column or a section that is gone move to one that is left.
 *
 * @param id Id of the dashboard.
 * @param sections The sections from top to bottom; a new one has an empty id.
 * @returns The sections as they were kept, with the ids of the new ones.
 */
export const saveSections = async(id: number, sections: Section[]): Promise<Section[]> => {
    const result = await fetchOne<{sections: Section[]}>({methodname: 'local_multidash_save_sections', args: {id,
        sections: sections.map(({id: section, widths, keepgaps}) => ({id: section, widths, keepgaps: Boolean(keepgaps)}))}});
    return result.sections;
};

/**
 * Create the dashboards of a file that was uploaded and reviewed.
 *
 * @param scope The list they go to.
 * @param draftid The draft area of the file.
 * @param include The places in the file of the dashboards to create.
 * @param replacements The target chosen in place of each one this site does not have, by its ref; 0 leaves it out.
 * @param enable Whether dashboards of the site are turned on at once.
 * @returns The rows of the list and the names of the new dashboards.
 */
export const importDashboards = async(scope: Scope, draftid: number, include: number[], replacements: Record<number, number>,
    enable: boolean): Promise<{rows: DashboardRow[]; created: string[]}> => {
    const result = await fetchOne<{rows: ServerRow[]; created: string[]}>({methodname: 'local_multidash_import_dashboards', args: {
        scope,
        draftid,
        include,
        replacements: Object.entries(replacements).map(([ref, id]) => ({ref: Number(ref), id})),
        enable,
    }});
    return {rows: toRows(result.rows), created: result.created};
};

/**
 * Keep the design of a dashboard.
 *
 * @param id Id of the dashboard.
 * @param design The width of the page, the block drawer, the frame of the blocks, their spacing and the colour.
 * @returns The design as it was kept.
 */
export const saveDesign = (id: number, design: Design): Promise<Design> =>
    fetchOne<Design>({methodname: 'local_multidash_save_design', args: {id, ...design}});
