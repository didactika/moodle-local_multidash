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
 * Putting things of a list in another order by dragging one of them by its handle: the thing follows the pointer, lifted over
 * the others, and changes place with them as it passes their middle; the page scrolls when the pointer nears the top or the
 * bottom of the window. Where things are is read from the layout of the page, so the slides of the others never mislead it.
 *
 * @module     local_multidash/common/dragsort
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {dropTooltips} from './tooltips';

/** How close to the top or the bottom of the window the pointer scrolls the page, in pixels. */
const EDGE = 72;

/** How far the page scrolls in each frame near an edge, in pixels. */
const STEP = 14;

/**
 * What a drag needs to know.
 *
 * @typedef {Object} DragOptions
 * @property {string} id The id of the thing dragged.
 * @property {function(): string[]} ids The ids of the things, in their order now.
 * @property {function(string): (HTMLElement|null)} element The element of a thing.
 * @property {function(string[])} onMove Show the things in a new order.
 * @property {function(string[], string[])} onDrop The thing was let go: the order before the drag and after it.
 * @property {function()} [onStart] What changes on the page while something is dragged, before it is measured.
 * @property {function()} [onEnd] What goes back once it is let go.
 * @property {boolean} [settle] Whether the thing slides into its place when it is let go; not when what goes back changes the
 * layout.
 */

/**
 * The top of an element on the page, without any transform it is given.
 *
 * @param {HTMLElement} element The element.
 * @returns {number} Its top, from the top of the window.
 */
const layoutTop = (element) => {
    const parent = element.offsetParent instanceof HTMLElement ? element.offsetParent : document.body;
    return parent.getBoundingClientRect().top + parent.clientTop + element.offsetTop;
};

/**
 * Start dragging a thing by its handle.
 *
 * @param {DragOptions} options What the drag needs to know.
 * @param {{clientY: number}} start The pointer that pressed the handle.
 */
export const startDrag = (options, start) => {
    const node = options.element(options.id);
    if (!node) {
        return;
    }
    const before = options.ids();
    const grab = Math.max(0, start.clientY - node.getBoundingClientRect().top);
    node.dataset.dragging = '1';
    // The tooltip of the handle would stay where the drag started; no other one shows until the thing is let go.
    dropTooltips(node);
    document.documentElement.dataset.lmdDragging = '1';
    options.onStart?.();
    // What started the drag may have made things smaller: the page scrolls so the thing stays under the pointer.
    window.scrollBy(0, layoutTop(node) - (start.clientY - Math.min(grab, node.offsetHeight / 2)));
    const hold = Math.min(grab, node.offsetHeight / 2);
    let y = start.clientY;
    let frame = 0;

    const place = () => {
        node.style.transform = `translateY(${y - hold - layoutTop(node)}px)`;
    };

    const follow = () => {
        const ids = options.ids();
        const from = ids.indexOf(options.id);
        let to = from;
        ids.forEach((id, index) => {
            const other = index === from ? null : options.element(id);
            if (!other) {
                return;
            }
            const middle = layoutTop(other) + other.offsetHeight / 2;
            if (index < from && y < middle) {
                to = Math.min(to, index);
            } else if (index > from && y > middle) {
                to = Math.max(to, index);
            }
        });
        if (to !== from) {
            const next = [...ids];
            next.splice(from, 1);
            next.splice(to, 0, options.id);
            options.onMove(next);
            window.requestAnimationFrame(place);
        }
        place();
    };

    const scroll = () => {
        let step = 0;
        if (y < EDGE) {
            step = -STEP;
        } else if (y > window.innerHeight - EDGE) {
            step = STEP;
        }
        if (step === 0) {
            frame = 0;
            return;
        }
        window.scrollBy(0, step);
        follow();
        frame = window.requestAnimationFrame(scroll);
    };

    const move = (pointer) => {
        y = pointer.clientY;
        follow();
        if (frame === 0) {
            frame = window.requestAnimationFrame(scroll);
        }
    };

    const stop = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', stop);
        window.removeEventListener('pointercancel', stop);
        window.cancelAnimationFrame(frame);
        const shift = node.style.transform;
        node.style.transform = '';
        delete node.dataset.dragging;
        delete document.documentElement.dataset.lmdDragging;
        options.onEnd?.();
        if (options.settle !== false && shift && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            node.animate([{transform: shift}, {transform: 'none'}], {duration: 160, easing: 'cubic-bezier(.2, 0, 0, 1)'});
        }
        options.onDrop(before, options.ids());
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    place();
};
