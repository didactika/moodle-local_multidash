/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The rows each page of a list covers.
 *
 * @module     local_multidash/lib/paging
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * The rows a page covers, counted from one, and none when the list is empty.
 *
 * @param page Page, counted from 0.
 * @param perpage Rows on a page.
 * @param total Rows in the list.
 * @returns The first and the last row of the page.
 */
export const pageRange = (page: number, perpage: number, total: number): {from: number; to: number} =>
    ({from: total === 0 ? 0 : (page * perpage) + 1, to: Math.min(total, (page + 1) * perpage)});

/**
 * The last page of a list, counted from 0.
 *
 * @param perpage Rows on a page.
 * @param total Rows in the list.
 * @returns The last page.
 */
export const lastPage = (perpage: number, total: number): number => Math.max(0, Math.ceil(total / perpage) - 1);
