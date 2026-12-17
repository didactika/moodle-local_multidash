/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tooltips of Moodle for the icon buttons the components draw. Moodle gives a tooltip to what the server drew when the
 * page loads; what a component draws later gets the same one here, from the Bootstrap of the theme. The tooltip reads the
 * accessible name of its element every time it opens, so it always says what the button says; a help button says instead
 * the help in its data-tooltip, and keeps it on a click, which is how it is read.
 *
 * @module     local_multidash/engine/tooltip
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {requireAsync} from '@moodle/lms/core/amd';

/** A tooltip of Bootstrap. */
interface Instance {
    hide(): void;
    dispose(): void;
}

/** What the module of Bootstrap offers for tooltips. */
interface TooltipClass {
    getOrCreateInstance(element: Element, config?: Record<string, unknown>): Instance;
    getInstance(element: Element): Instance | null;
}

let loading: Promise<TooltipClass | null> | null = null;

const load = async(): Promise<TooltipClass | null> => {
    try {
        const module = await requireAsync<{Tooltip?: TooltipClass}>('bootstrap');
        return module.Tooltip ?? null;
    } catch {
        return null;
    }
};

/**
 * Keep a tooltip from opening. Moodle already waits for it to be shown, as it heard it was about to be, so it is told that it
 * is done: its tests would wait for it for ever.
 *
 * @param event What Bootstrap says before it shows a tooltip.
 */
export const keepClosed = (event: Event): void => {
    event.preventDefault();
    const {jQuery} = window as unknown as {jQuery?: (target: EventTarget | null) => {trigger: (name: string) => void}};
    jQuery?.(event.target).trigger('shown.bs.tooltip');
};

/** The parts of the page that belong to the plugin. */
const OWN = '.lmd, [data-region="local_multidash-design"], .path-local-multidash .modal, .path-admin-local-multidash .modal';

let held = false;

/**
 * Keep the tooltips of the plugin to the pointer and the keyboard, the ones given here and the ones Moodle gives to what the
 * server drew. Bootstrap shows a tooltip on hover and on focus, and a click leaves the focus on its button, so the tooltip
 * stayed after the pointer had gone; a panel or a dialog that gives the focus back to its button on closing opened it with the
 * pointer elsewhere. A tooltip now opens only under the pointer or where the keyboard brought the focus (:focus-visible), and
 * a click or the pointer leaving hides it, unless the keyboard brought the focus there: then it stays while the focus does. A
 * help button keeps its own: it opens and stays on a click, which is how it is read on a touch.
 */
export const holdTooltipsToPointer = (): void => {
    if (held) {
        return;
    }
    held = true;
    loading ??= load();
    const tipped = (target: EventTarget | null): HTMLElement | null =>
        target instanceof HTMLElement && target.closest(OWN) && target.dataset.tooltip === undefined ? target : null;
    document.addEventListener('show.bs.tooltip', (event) => {
        const element = tipped(event.target);
        if (element && !element.matches(':hover') && !element.matches(':focus-visible')) {
            keepClosed(event);
        }
    }, true);
    const hide = (element: HTMLElement | null): void => {
        if (element) {
            void loading?.then((Tooltip) => Tooltip?.getInstance(element)?.hide());
        }
    };
    document.addEventListener('mouseleave', (event) => {
        const element = tipped(event.target);
        if (element && !element.matches(':focus-visible')) {
            hide(element);
        }
    }, true);
    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target.closest('[data-bs-toggle="tooltip"]') : null;
        hide(tipped(target));
    }, true);
};

/**
 * Give an element the tooltip of Moodle, with its accessible name or, for a help button, its data-tooltip. Used as the ref
 * of the element, it returns what takes the tooltip away when the element goes.
 *
 * @param element The element, or null when it goes.
 * @returns What takes the tooltip away.
 */
export const tooltip = (element: HTMLElement | null): (() => void) | undefined => {
    if (!element) {
        return undefined;
    }
    loading ??= load();
    let alive = true;
    // A click hides it, so it does not stay over a menu or a dialog the button opens.
    const hide = (): void => {
        if (element.dataset.tooltip === undefined) {
            void loading?.then((Tooltip) => Tooltip?.getInstance(element)?.hide());
        }
    };
    holdTooltipsToPointer();
    element.addEventListener('click', hide);
    void loading.then((Tooltip) => (alive ? Tooltip?.getOrCreateInstance(element, {
        title: () => element.dataset.tooltip ?? element.getAttribute('aria-label') ?? '',
        trigger: 'hover focus',
    }) : undefined));
    return () => {
        alive = false;
        element.removeEventListener('click', hide);
        // A tooltip still fading out would run its last step on a disposed one, so it is disposed once the fade is over, and
        // only when the element has left the page: drawn again, it keeps its tooltip.
        void loading?.then((Tooltip) => window.setTimeout(() => {
            if (!element.isConnected) {
                Tooltip?.getInstance(element)?.dispose();
            }
        }, 300));
    };
};

/**
 * Hide the tooltips of the elements inside another, as the one of a handle when the thing it moves starts to be dragged.
 *
 * @param root The element.
 */
export const dropTooltips = (root: Element): void => {
    void loading?.then((Tooltip) => [root, ...Array.from(root.querySelectorAll('[aria-label]'))]
        .forEach((element) => Tooltip?.getInstance(element)?.hide()));
};
