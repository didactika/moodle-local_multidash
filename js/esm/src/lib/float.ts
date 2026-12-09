/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Where a menu that opens inside a box that scrolls is put, so the box never cuts it.
 *
 * @module     local_multidash/lib/float
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Float a menu under its button, aligned to its end, or over it when there is no room below.
 *
 * @param holder The element that holds the button and the menu.
 */
export const place = (holder: HTMLElement): void => {
    const button = holder.querySelector<HTMLElement>('button');
    const menu = holder.querySelector<HTMLElement>('.dropdown-menu');
    if (!button || !menu) {
        return;
    }
    menu.style.position = '';
    menu.style.inset = '';
    if (!holder.closest('.table-responsive') || !menu.classList.contains('show')) {
        return;
    }
    const gap = 2;
    const edge = 8;
    // The menu floats before it is measured, since its width depends on where it sits.
    menu.style.position = 'fixed';
    menu.style.inset = '0 auto auto 0';
    const rect = button.getBoundingClientRect();
    const left = Math.max(edge, Math.min(rect.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - edge));
    const below = rect.bottom + gap;
    const top = below + menu.offsetHeight > window.innerHeight - edge ? Math.max(edge, rect.top - menu.offsetHeight - gap) : below;
    // A theme may give an ancestor a transform, which moves the origin of a fixed box; where the menu landed at 0 says where it is.
    const origin = menu.getBoundingClientRect();
    menu.style.inset = `${top - origin.top}px auto auto ${left - origin.left}px`;
};
