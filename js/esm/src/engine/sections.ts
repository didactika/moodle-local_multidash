/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sections of a dashboard on the page, in edit mode. The server draws every section with every column it could have and
 * the spare sections, all hidden but the ones in use; these functions put them in the order of the sections, show the
 * columns each one uses with their widths and move the blocks Moodle drew from one column to another, the way the server
 * moves them when the sections are kept.
 *
 * @module     local_multidash/engine/sections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import type {Section, Text} from '../types';

/** The prefix of the names of the regions of the dashboards. */
const REGION_PREFIX = 'md-';

/** The letters that name the columns of a section, as the server names their regions: Moodle allows no digit in them. */
const COLUMN_LETTERS = 'abcd';

/**
 * The element of a section.
 *
 * @param id Id of the section.
 * @returns The element, when the page has it.
 */
export const sectionElement = (id: string): HTMLElement | null =>
    document.querySelector(`[data-region="local_multidash-section"][data-section="${id}"]`);

/**
 * The element of a column of a section.
 *
 * @param id Id of the section.
 * @param index The column, counted from 0.
 * @returns The element, when the page has it.
 */
export const columnElement = (id: string, index: number): HTMLElement | null =>
    document.querySelector(`[data-region="local_multidash-column"][data-name="${REGION_PREFIX}${id}-${COLUMN_LETTERS[index]}"]`);

/**
 * How many blocks a section holds.
 *
 * @param id Id of the section.
 * @returns How many.
 */
export const blockCount = (id: string): number =>
    sectionElement(id)?.querySelectorAll('aside[data-blockregion] > .block').length ?? 0;

/**
 * Move the blocks of a column to the end of another, with the links that skip them.
 *
 * @param from The column the blocks leave.
 * @param to The column they go to.
 * @returns Whether a block moved.
 */
export const moveBlocks = (from: HTMLElement | null, to: HTMLElement | null): boolean => {
    const source = from?.querySelector<HTMLElement>('aside[data-blockregion]');
    const target = to?.querySelector<HTMLElement>('aside[data-blockregion]');
    if (!source || !target || source === target) {
        return false;
    }
    const moving = [...source.children].filter((child) => !/^H[1-6]$/.test(child.tagName));
    moving.forEach((child) => target.appendChild(child));
    return moving.some((child) => child.classList.contains('block'));
};

/**
 * Put the sections on the page: in their order, each one shown with the columns it uses and their widths, the spare ones
 * hidden after them. The sections that change place slide to it, unless the person prefers less motion.
 *
 * @param sections The sections, in order.
 * @param spares The ids of the spare sections.
 * @param columns The most columns of a section.
 * @param text The texts of the page.
 */
export const arrange = (sections: Section[], spares: string[], columns: number, text: Text): void => {
    const list = document.querySelector<HTMLElement>('[data-region="local_multidash-sections"]');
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
                element.classList.forEach((name) => /^col-md-\d+$/.test(name) && element.classList.remove(name));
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
