/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The rows of a list, read from the way the server writes them.
 *
 * @module     local_multidash/lib/rows
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import type {DashboardRow, ServerRow} from '../types';

/**
 * Read the rows the server sent, in the properties of the page or in the answer of a web service.
 *
 * @param rows The rows as the server writes them.
 * @returns The rows.
 */
export const toRows = (rows: ServerRow[]): DashboardRow[] => rows.map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    layout: row.layout,
    layoutLabel: row.layoutlabel,
    enabled: row.enabled,
    blocks: row.blocks,
    everyone: row.everyone,
    audience: row.audience,
    audienceMore: row.audiencemore,
    viewUrl: row.viewurl,
    editUrl: row.editurl,
}));
