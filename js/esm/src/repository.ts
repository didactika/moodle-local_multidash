/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every call of the plugin to the server, in one place: the components only ever talk to this module. The lists ask for a page at
 * a time, which the server searches, filters and pages; a change answers with the first page of its list.
 *
 * @module     local_multidash/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {fetchOne} from '@moodle/lms/core/ajax';
import {requireAsync} from '@moodle/lms/core/amd';
import {toRows} from './lib/rows';
import type {Design, Scope, Section, ServerPage, ServerRow} from './types';

/** A page of a list as the web services of the lists answer with it. */
interface PageAnswer {
    rows: ServerRow[];
    total: number;
    page: number;
    counts: {filter: string; count: number}[];
    exportable: boolean;
    exportpeople: boolean;
    noticefailed?: boolean;
    scope: Scope;
}

/**
 * Read a page of a list the server answers with.
 *
 * @param result What the server answered.
 * @returns The page.
 */
const toPage = (result: PageAnswer): ServerPage => ({
    rows: toRows(result.rows),
    total: result.total,
    page: result.page,
    counts: Object.fromEntries(result.counts.map((item) => [item.filter, item.count])),
    exportable: result.exportable,
    exportPeople: result.exportpeople,
    noticeFailed: result.noticefailed,
    scope: result.scope,
});

/**
 * Call one web service of the plugin that changes a list, and read the first page of the list it answers with.
 *
 * @param methodname Name of the web service function.
 * @param args Arguments.
 * @returns The first page of the list.
 */
const change = async(methodname: string, args: Record<string, unknown>): Promise<ServerPage> =>
    toPage(await fetchOne<PageAnswer>({methodname, args}));

/**
 * A page of a list, searched, filtered and paged by the server.
 *
 * @param scope The list: site, own or all.
 * @param listing The words searched for, the filter, the page and its size.
 * @returns The rows of the page, how many match, the page given, how many match each filter, whether the list has anything
 * to download and the list.
 */
export const getPage = async(scope: Scope, listing: {search: string; filter: string; page: number; perpage: number}):
    Promise<ServerPage> => toPage(await fetchOne<PageAnswer>({
    methodname: 'local_multidash_get_dashboards',
    args: {scope, ...listing},
}));

/**
 * Enable or disable a dashboard.
 *
 * @param id Id of the dashboard.
 * @param enabled Whether people can use it.
 * @returns The first page of its list.
 */
export const setEnabled = (id: number, enabled: boolean): Promise<ServerPage> =>
    change('local_multidash_set_enabled', {id, enabled});

/**
 * Move a dashboard in its list.
 *
 * @param id Id of the dashboard.
 * @param places How many places: negative to move it up, positive to move it down.
 * @returns The first page of its list.
 */
export const moveDashboard = (id: number, places: number): Promise<ServerPage> =>
    change('local_multidash_move_dashboard', {id, direction: places});

/**
 * Copy a dashboard, with its blocks.
 *
 * @param id Id of the dashboard.
 * @returns The first page of its list.
 */
export const duplicateDashboard = (id: number): Promise<ServerPage> => change('local_multidash_duplicate_dashboard', {id});

/**
 * Delete a dashboard, with its blocks.
 *
 * @param id Id of the dashboard.
 * @param scope The list it is deleted from.
 * @param notify Whether the owner of the personal dashboard of someone else is told.
 * @returns The first page of its list, which says whether the notice could not be sent.
 */
export const deleteDashboard = (id: number, scope: Scope, notify: boolean): Promise<ServerPage> =>
    change('local_multidash_delete_dashboard', {id, scope, notify});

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
 * @returns The first page of the list and the names of the new dashboards.
 */
export const importDashboards = async(scope: Scope, draftid: number, include: number[], replacements: Record<number, number>,
    enable: boolean): Promise<{page: ServerPage; created: string[]}> => {
    const result = await fetchOne<PageAnswer & {created: string[]}>({methodname: 'local_multidash_import_dashboards', args: {
        scope,
        draftid,
        include,
        replacements: Object.entries(replacements).map(([ref, id]) => ({ref: Number(ref), id})),
        enable,
    }});
    return {page: toPage(result), created: result.created};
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

/**
 * Keep whether the dashboard a person switches to is the one they get next time.
 *
 * @param remember Whether it is.
 * @returns Whether it is, as it was kept.
 */
export const setRemember = async(remember: boolean): Promise<boolean> =>
    (await fetchOne<{remember: boolean}>({methodname: 'local_multidash_set_remember', args: {remember}})).remember;

/** The module of Moodle that keeps the preferences of the person. */
interface UserRepository {
    setUserPreference(name: string, value?: string | null): Promise<unknown>;
}

/**
 * Keep a user preference of the person.
 *
 * @param name Its name.
 * @param value Its value, or null to remove it.
 * @returns Resolves once it is kept.
 */
export const setPreference = async(name: string, value: string | null): Promise<void> => {
    const module = await requireAsync<UserRepository | {default: UserRepository}>('core_user/repository');
    await ('default' in module ? module.default : module).setUserPreference(name, value);
};
