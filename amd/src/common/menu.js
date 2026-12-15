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
 * The menus of the screens of the plugin: a button that opens, under it, whatever its menu holds. They work the same with
 * Bootstrap 4 and 5, since neither opens them: the holder has `data-menu`, its button `data-menu-toggle` and the menu is the
 * `.dropdown-menu` next to it. Choosing an item, a click outside, Escape, scrolling the box of a table or resizing the window
 * closes it; a menu in a box that scrolls floats next to its button so the box never cuts it. The tooltip of the button goes
 * away while its menu is open, so it does not cover what is around it.
 *
 * @module     local_multidash/common/menu
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import $ from 'jquery';
import {dropTooltips} from './tooltips';

/** @type {HTMLElement|null} The holder of the menu that is open. */
let current = null;
let installed = false;

/**
 * Float a menu inside the box of a table next to its button, so the box never cuts it.
 *
 * @param {HTMLElement} holder The holder of the menu.
 */
const place = (holder) => {
    const button = holder.querySelector('[data-menu-toggle]');
    const menu = holder.querySelector('.dropdown-menu');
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

/**
 * Close the menu that is open.
 *
 * @param {boolean} [focus] Whether the focus goes back to its button.
 */
export const close = (focus = false) => {
    if (!current) {
        return;
    }
    const holder = current;
    current = null;
    const button = holder.querySelector('[data-menu-toggle]');
    const menu = holder.querySelector('.dropdown-menu');
    menu?.classList.remove('show');
    if (menu) {
        menu.style.position = '';
        menu.style.inset = '';
    }
    button?.setAttribute('aria-expanded', 'false');
    if (focus) {
        button?.focus();
    }
};

/**
 * Open a menu.
 *
 * @param {HTMLElement} holder The holder of the menu.
 */
const open = (holder) => {
    close();
    const button = holder.querySelector('[data-menu-toggle]');
    const menu = holder.querySelector('.dropdown-menu');
    if (!button || !menu || button.disabled) {
        return;
    }
    current = holder;
    dropTooltips(holder);
    menu.classList.add('show');
    button.setAttribute('aria-expanded', 'true');
    place(holder);
    menu.querySelector('.dropdown-item:not(:disabled):not(.disabled)')?.focus();
};

/**
 * Make the menus of the page open and close. It is installed once per page, whatever calls it.
 */
export const install = () => {
    if (installed) {
        return;
    }
    installed = true;
    // While its menu is open, the tooltip of a button does not come back, even if the pointer goes over the button again.
    $(document).on('show.bs.tooltip', '[data-menu-toggle][aria-expanded="true"]', (event) => event.preventDefault());
    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const toggle = target?.closest('[data-menu-toggle]');
        if (toggle) {
            const holder = toggle.closest('[data-menu]');
            if (holder === current) {
                close();
            } else if (holder) {
                open(holder);
            }
            return;
        }
        // Choosing an item closes its menu, once whoever handles the item has read it.
        if (current && target?.closest('.dropdown-item') && current.contains(target)) {
            close(true);
        }
    });
    document.addEventListener('pointerdown', (event) => {
        if (current && !current.contains(event.target)) {
            close();
        }
    }, true);
    // On the window and in the capture phase, before Bootstrap reads the keys of every dropdown menu of the page.
    window.addEventListener('keydown', (event) => {
        if (current && event.key === 'Escape') {
            event.stopPropagation();
            close(true);
        }
    }, true);
    // A floating menu would stay behind while its row scrolls away, so scrolling the box of its table or the page closes it.
    document.addEventListener('scroll', (event) => {
        const table = current?.closest('.table-responsive');
        const box = event.target instanceof Element ? event.target : null;
        if (table && (!box || box.contains(table))) {
            close();
        }
    }, true);
    window.addEventListener('resize', () => close());
};
