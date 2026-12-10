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
 * The sections of a dashboard on the page, in edit mode. The server draws every section with every column it could have and
 * the spare sections, all hidden but the ones in use; these functions put them in the order of the sections, show the
 * columns each one uses with their widths and move the blocks Moodle drew from one column to another, the way the server
 * moves them when the sections are kept.
 *
 * @module     local_multidash/edit/sections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The prefix of the names of the regions of the dashboards. */
const REGION_PREFIX = 'md-';

/** The letters that name the columns of a section, as the server names their regions: Moodle allows no digit in them. */
const COLUMN_LETTERS = 'abcd';

/**
 * The element of a section.
 *
 * @param {string} id Id of the section.
 * @returns {HTMLElement|null}
 */
export const sectionElement = (id) =>
    document.querySelector(`[data-region="local_multidash-section"][data-section="${id}"]`);

/**
 * The element of a column of a section.
 *
 * @param {string} id Id of the section.
 * @param {number} index The column, counted from 0.
 * @returns {HTMLElement|null}
 */
export const columnElement = (id, index) =>
    document.querySelector(`[data-region="local_multidash-column"][data-name="${REGION_PREFIX}${id}-${COLUMN_LETTERS[index]}"]`);

/**
 * How many blocks a section holds.
 *
 * @param {string} id Id of the section.
 * @returns {number}
 */
export const blockCount = (id) => sectionElement(id)?.querySelectorAll('aside[data-blockregion] > .block').length ?? 0;

/**
 * Move the blocks of a column to the end of another, with the links that skip them.
 *
 * @param {HTMLElement|null} from The column the blocks leave.
 * @param {HTMLElement|null} to The column they go to.
 * @returns {boolean} Whether a block moved.
 */
export const moveBlocks = (from, to) => {
    const source = from?.querySelector('aside[data-blockregion]');
    const target = to?.querySelector('aside[data-blockregion]');
    if (!source || !target || source === target) {
        return false;
    }
    const moving = Array.from(source.children).filter((child) => !/^H[1-6]$/.test(child.tagName));
    moving.forEach((child) => target.appendChild(child));
    return moving.some((child) => child.classList.contains('block'));
};

/**
 * Put the sections on the page: in their order, each one shown with the columns it uses and their widths, the spare ones
 * hidden after them. The sections that change place slide to it, unless the person prefers less motion.
 *
 * @param {Array<{id: string, widths: number[]}>} sections The sections, in order.
 * @param {string[]} spares The ids of the spare sections.
 * @param {number} columns The most columns of a section.
 * @param {function} text The texts of the page.
 */
export const arrange = (sections, spares, columns, text) => {
    const list = document.querySelector('[data-region="local_multidash-sections"]');
    if (!list) {
        return;
    }
    const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const nodes = sections.map((section) => sectionElement(section.id));
    const before = new Map(nodes.map((node) => [node, node?.getBoundingClientRect().top ?? 0]));

    sections.forEach((section, index) => {
        const node = nodes[index];
        if (!node) {
            return;
        }
        if (list.children[index] !== node) {
            list.insertBefore(node, list.children[index] ?? null);
        }
        node.hidden = false;
        node.setAttribute('aria-label', text('section_label', index + 1));
        for (let column = 0; column < columns; column++) {
            const element = columnElement(section.id, column);
            if (!element) {
                continue;
            }
            const width = section.widths[column];
            element.hidden = width === undefined;
            element.setAttribute('aria-label', text('column_label', {section: index + 1, column: column + 1}));
            if (width !== undefined) {
                Array.from(element.classList).forEach((name) => /^col-md-\d+$/.test(name) && element.classList.remove(name));
                element.classList.add(`col-md-${width}`);
                element.dataset.width = String(width);
            }
        }
    });
    for (const id of spares) {
        const node = sectionElement(id);
        if (node) {
            node.hidden = true;
            list.appendChild(node);
        }
    }
    if (focus && document.activeElement !== focus && focus.isConnected) {
        focus.focus({preventScroll: true});
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    for (const node of nodes) {
        const top = node ? before.get(node) : undefined;
        if (!node || node.dataset.dragging || top === undefined || top === 0) {
            continue;
        }
        const delta = top - node.getBoundingClientRect().top;
        if (Math.abs(delta) < 1) {
            continue;
        }
        node.animate([{transform: `translateY(${delta}px)`}, {transform: 'none'}],
            {duration: 180, easing: 'cubic-bezier(.2, 0, 0, 1)'});
    }
};
