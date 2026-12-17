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
 * The box a table lives in: it keeps one height whatever the table holds, the room the window leaves it, and its columns keep the
 * width they had, so a filter or another page never moves them.
 *
 * @module     local_multidash/local/common/table
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The least height of the box of a table, in pixels (18rem), however short the window is. */
const TABLE_MIN = 288;

/** The least width of the column of the names, in pixels (7rem): in a narrower box the table scrolls sideways. */
const NAME_MIN = 112;

/**
 * The room the page keeps under a card, down to its end, in pixels: the margin of the card, the bottom padding, border and margin
 * of each box around it, and what comes after each of them. A card that ends that far above the bottom of the window leaves the
 * page nothing to scroll.
 *
 * @param {HTMLElement} card The card.
 * @param {boolean} after Whether what comes after each box, such as the footer of the page, counts.
 * @returns {number}
 */
const roomUnder = (card, after) => {
    const size = (value) => parseFloat(value) || 0;
    let room = 0;
    for (let node = card; node && node !== document.body; node = node.parentElement) {
        const style = getComputedStyle(node);
        room += size(style.marginBottom) + (node === card ? 0 : size(style.paddingBottom) + size(style.borderBottomWidth));
        for (let next = after ? node.nextElementSibling : null; next; next = next.nextElementSibling) {
            const its = getComputedStyle(next);
            if (its.display !== 'none' && its.float === 'none' && !['absolute', 'fixed'].includes(its.position)) {
                room += next.getBoundingClientRect().height + size(its.marginTop) + size(its.marginBottom);
            }
        }
    }
    return room;
};

/**
 * Give the box of a table what is left of the window from where it starts, less what comes under it in its card (the pager) and
 * the room the page keeps under the card, so on a computer the filters, the table and the pager fit the window without scrolling
 * the page. It is measured again when the window changes size or what is above it moves it.
 *
 * @param {HTMLElement} box The box of the table.
 */
export const fitHeight = (box) => {
    const fit = () => {
        // While the empty state takes the place of the rows, the box keeps the height measured while they were shown.
        if (!box.isConnected || box.querySelector('[data-region="empty"]')) {
            return;
        }
        const rect = box.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const frame = box.closest('.card');
        const card = frame?.getBoundingClientRect();
        // The line of the card stays under the empty state, so it is not part of what the empty state takes the place of.
        const line = frame ? parseFloat(getComputedStyle(frame).borderBottomWidth) || 0 : 0;
        const below = card ? Math.max(0, card.bottom - rect.bottom - line) : 0;
        const left = window.innerHeight - top - below - line;
        const fits = left - roomUnder(frame ?? box, true);
        // With a footer too tall for the window the page scrolls whatever the table does, so the table leaves it no room.
        const height = Math.max(TABLE_MIN, fits < TABLE_MIN ? left - roomUnder(frame ?? box, false) : fits);
        // On the card, so the empty state that may take the place of the table and of its pager has the same height.
        const holder = frame ?? box;
        holder.style.setProperty('--lmd-table-h', height + 'px');
        holder.style.setProperty('--lmd-foot-n', String(below));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(document.body);
    const card = box.closest('.card');
    if (card) {
        observer.observe(card);
    }
    window.addEventListener('resize', fit);
};

/**
 * Keep the columns of a table still: once it has rows the width the browser gives each column is kept, and measured again only
 * when the box of the table changes width. The column of the names, the headers of the rows, takes what the others leave, since
 * its texts are cut with an ellipsis: the table fits its box until that column is down to its least width.
 *
 * @param {HTMLElement} box The box of the table.
 * @returns {function()} What to call when the table is drawn again.
 */
export const stableColumns = (box) => {
    let width = box.clientWidth;
    let widths = null;
    let names = -1;
    const measure = () => {
        const table = box.querySelector('table');
        const heads = Array.from(table?.tHead?.rows[0]?.cells ?? []);
        const first = table?.tBodies[0]?.rows[0];
        if (!table || !first) {
            return;
        }
        table.style.tableLayout = '';
        table.style.minWidth = '';
        heads.forEach((head) => {
            head.style.width = '';
        });
        widths = heads.map((head) => head.getBoundingClientRect().width);
        names = Array.from(first.cells).findIndex((cell) => cell.matches('th[scope="row"]'));
        apply();
    };
    const apply = () => {
        const table = box.querySelector('table');
        const heads = Array.from(table?.tHead?.rows[0]?.cells ?? []);
        if (!table || !widths || widths.length !== heads.length) {
            measure();
            return;
        }
        let others = 0;
        heads.forEach((head, index) => {
            const kept = index !== names;
            head.style.width = kept ? `${widths[index]}px` : '';
            others += kept ? widths[index] : 0;
        });
        table.style.minWidth = names < 0 ? '' : `${Math.ceil(others) + NAME_MIN}px`;
        table.style.tableLayout = 'fixed';
        // The first column stays in sight on a phone only while the table really scrolls sideways.
        box.toggleAttribute('data-scrolls', box.scrollWidth > box.clientWidth + 1);
    };
    new ResizeObserver(() => {
        if (Math.abs(box.clientWidth - width) > 1) {
            width = box.clientWidth;
            widths = null;
            measure();
        }
    }).observe(box);
    return apply;
};
