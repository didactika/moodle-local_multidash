/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What the tests of the components share: rows and pages as the server writes them.
 *
 * @module     local_multidash/tests/helpers
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import type {Scope, ServerRow} from '../src/types';

/**
 * A row as the server writes it.
 *
 * @param id Id of the dashboard.
 * @param name Its name.
 * @param changes What is different from a dashboard of the site the person may change.
 * @returns The row.
 */
export const serverRow = (id: number, name: string, changes: Partial<ServerRow> = {}): ServerRow => ({
    id,
    name,
    description: '',
    layoutlabel: '1 section',
    enabled: true,
    site: true,
    standard: false,
    owner: '',
    blocks: 0,
    everyone: true,
    audience: [],
    audiencemore: 0,
    modified: '',
    canedit: true,
    candelete: true,
    canassign: true,
    cantoggle: true,
    canduplicate: true,
    others: false,
    notifiable: false,
    people: false,
    viewurl: `https://example.com/view.php?id=${id}`,
    editurl: `https://example.com/edit.php?id=${id}`,
    ...changes,
} as ServerRow);

/**
 * A page of a list as the server answers with it.
 *
 * @param rows Its rows.
 * @param scope The list.
 * @param total How many dashboards match; as many as rows when it is left out.
 * @returns The answer.
 */
export const serverPage = (rows: ServerRow[], scope: Scope = 'site', total = rows.length) => ({
    rows,
    total,
    page: 0,
    counts: [{filter: '', count: total}, {filter: 'enabled', count: total}, {filter: 'disabled', count: 0}],
    exportable: true,
    exportpeople: false,
    scope,
});
