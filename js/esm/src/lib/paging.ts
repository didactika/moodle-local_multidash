/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sizes of the pages of a list and the rows each page covers.
 *
 * @module     local_multidash/lib/paging
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The sizes a page of a list may have, 0 being every row at once. */
export const PAGE_SIZES = [12, 24, 48, 96, 0];

/**
 * The rows a page covers, counted from one, and none when the list is empty.
 *
 * @param page Current page, counted from 0.
 * @param perpage Rows on a page, 0 for all of them.
 * @param total Rows of the list.
 * @returns The first and the last row of the page.
 */
export const pageRange = (page: number, perpage: number, total: number): {from: number; to: number} => {
    const size = perpage > 0 ? perpage : Math.max(total, 1);
    return {from: total === 0 ? 0 : (page * size) + 1, to: Math.min(total, (page + 1) * size)};
};

/**
 * The sizes a pager offers for a list, the ones smaller than it and all of it, and the one it shows: All when every row fits
 * on the page. A list of up to 12 rows offers All only; one of 13 to 24 offers 12 and All; and so on up to 12, 24, 48, 96, All.
 * A list without All, which the server pages, offers every size and shows the one it has.
 *
 * @param perpage Rows per page, 0 for all of them.
 * @param total How many rows there are.
 * @param options The sizes of page the list offers, 0 being every row.
 * @returns The sizes and the one shown.
 */
export const fitPageSizes = (perpage: number, total: number, options: number[] = PAGE_SIZES): {sizes: number[]; shown: number} => {
    const hasAll = options.includes(0);
    return {
        sizes: options.filter((size) => !hasAll || size === 0 || size < total),
        shown: hasAll && (perpage === 0 || perpage >= total) ? 0 : perpage,
    };
};

/**
 * The last page of a list, counted from 0.
 *
 * @param perpage Rows on a page, 0 for all of them.
 * @param total Rows of the list.
 * @returns The page.
 */
export const lastPage = (perpage: number, total: number): number =>
    (perpage > 0 ? Math.max(0, Math.ceil(total / perpage) - 1) : 0);
