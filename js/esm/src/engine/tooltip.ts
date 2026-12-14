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
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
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
    element.addEventListener('click', hide);
    void loading.then((Tooltip) => {
        if (alive && Tooltip) {
            Tooltip.getOrCreateInstance(element, {
                title: () => element.dataset.tooltip ?? element.getAttribute('aria-label') ?? '',
                trigger: 'hover focus',
            });
        }
    });
    return () => {
        alive = false;
        element.removeEventListener('click', hide);
        void loading?.then((Tooltip) => Tooltip?.getInstance(element)?.dispose());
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
