/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Putting things of a list in another order by dragging one of them by its handle: the thing follows the pointer, lifted over
 * the others, and changes place with them as it passes their middle; the page scrolls when the pointer nears the top or the
 * bottom of the window. Where things are is read from the layout of the page, so the slides of the others never mislead it.
 *
 * @module     local_multidash/engine/dragsort
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {dropTooltips} from './tooltip';

/** How close to the top or the bottom of the window the pointer scrolls the page, in pixels. */
const EDGE = 72;

/** How far the page scrolls in each frame near an edge, in pixels. */
const STEP = 14;

/** What a drag needs to know. */
export interface DragOptions {
    /** The id of the thing dragged. */
    id: string;
    /** The ids of the things, in their order now. */
    ids: () => string[];
    /** The element of a thing. */
    element: (id: string) => HTMLElement | null;
    /** Show the things in a new order. */
    onMove: (ids: string[]) => void;
    /** The thing was let go: the order before the drag and after it. */
    onDrop: (before: string[], after: string[]) => void;
    /** What changes on the page while something is dragged, before it is measured. */
    onStart?: () => void;
    /** What goes back once it is let go. */
    onEnd?: () => void;
    /** Whether the thing slides into its place when it is let go; not when what goes back changes the layout. */
    settle?: boolean;
}

/**
 * The top of an element on the page, without any transform it is given.
 *
 * @param element The element.
 * @returns Its top, from the top of the window.
 */
const layoutTop = (element: HTMLElement): number => {
    const parent = element.offsetParent instanceof HTMLElement ? element.offsetParent : document.body;
    return parent.getBoundingClientRect().top + parent.clientTop + element.offsetTop;
};

/**
 * Start dragging a thing by its handle.
 *
 * @param options What the drag needs to know.
 * @param start The pointer that pressed the handle.
 */
export const startDrag = (options: DragOptions, start: {clientY: number}): void => {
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

    const place = (): void => {
        node.style.transform = `translateY(${y - hold - layoutTop(node)}px)`;
    };

    const follow = (): void => {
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

    const scroll = (): void => {
        const down = y > window.innerHeight - EDGE ? STEP : 0;
        const step = y < EDGE ? -STEP : down;
        if (step === 0) {
            frame = 0;
            return;
        }
        window.scrollBy(0, step);
        follow();
        frame = window.requestAnimationFrame(scroll);
    };

    const move = (pointer: PointerEvent): void => {
        y = pointer.clientY;
        follow();
        if (frame === 0) {
            frame = window.requestAnimationFrame(scroll);
        }
    };

    const stop = (): void => {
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

/**
 * How many places the keyboard moves what can be dragged, by its handle.
 *
 * @param key The key pressed.
 * @returns One place up for the up arrow, one down for the down arrow, and none for any other key.
 */
export const stepOf = (key: string): -1 | 0 | 1 => {
    if (key === 'ArrowUp') {
        return -1;
    }
    return key === 'ArrowDown' ? 1 : 0;
};
