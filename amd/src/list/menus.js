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
 * The menus of a list: the status filter, the size of the page and the menu of each row. A menu inside the table floats over
 * it, so the box that scrolls the table never cuts it.
 *
 * @module     local_multidash/list/menus
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import selectors from './selectors';

/**
 * Float a menu under its button, aligned to its end, or over it when there is no room below.
 *
 * @param {HTMLElement} holder The element that holds the button and the menu.
 */
const place = (holder) => {
    const button = holder.querySelector(selectors.actions.toggleMenu);
    const menu = holder.querySelector('.dropdown-menu');
    menu.style.position = '';
    menu.style.inset = '';
    if (!holder.closest('.table-responsive') || !menu.classList.contains('show')) {
        return;
    }
    const gap = 2;
    const edge = 8;
    menu.style.position = 'fixed';
    menu.style.inset = '0 auto auto 0';
    const rect = button.getBoundingClientRect();
    const left = Math.max(edge, Math.min(rect.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - edge));
    const below = rect.bottom + gap;
    const top = below + menu.offsetHeight > window.innerHeight - edge ? Math.max(edge, rect.top - menu.offsetHeight - gap) : below;
    // A theme may give an ancestor a transform, which moves the origin of a fixed box.
    const origin = menu.getBoundingClientRect();
    menu.style.inset = `${top - origin.top}px auto auto ${left - origin.left}px`;
};

/**
 * Close every menu of the list that is open.
 *
 * @param {HTMLElement} root The list.
 */
export const closeMenus = (root) => {
    root.querySelectorAll(selectors.openMenu).forEach((menu) => {
        menu.classList.remove('show');
        menu.style.position = '';
        menu.style.inset = '';
        const button = menu.parentElement.querySelector(selectors.actions.toggleMenu);
        button.setAttribute('aria-expanded', 'false');
    });
};

/**
 * Open or close the menu of a button.
 *
 * @param {HTMLElement} root The list.
 * @param {HTMLElement} button The button of the menu.
 */
export const toggleMenu = (root, button) => {
    const holder = button.closest(selectors.menu);
    const menu = holder.querySelector('.dropdown-menu');
    const open = menu.classList.contains('show');
    closeMenus(root);
    if (open) {
        return;
    }
    menu.classList.add('show');
    button.setAttribute('aria-expanded', 'true');
    place(holder);
    const first = menu.querySelector('[aria-selected="true"]') || menu.querySelector('.dropdown-item');
    if (first) {
        first.focus();
    }
};

/**
 * Close the menus of the list when the person clicks outside them, presses Escape, or scrolls the page.
 *
 * @param {HTMLElement} root The list.
 */
export const registerMenus = (root) => {
    document.addEventListener('click', (event) => {
        if (!event.target.closest(selectors.menu) || !root.contains(event.target)) {
            closeMenus(root);
        }
    });
    root.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') {
            return;
        }
        const open = root.querySelector(selectors.openMenu);
        if (open) {
            closeMenus(root);
            open.parentElement.querySelector(selectors.actions.toggleMenu).focus();
        }
    });
    window.addEventListener('resize', () => closeMenus(root));
    window.addEventListener('scroll', () => closeMenus(root), true);
};
