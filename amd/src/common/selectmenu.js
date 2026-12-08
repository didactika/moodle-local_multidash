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
 * The list a select of the plugin opens. The browser draws its own list, which a page cannot style, so a select inside the root
 * of the screens of the plugin opens a dropdown menu instead, with the chosen option marked and the groups as headers. The
 * select underneath keeps its value and fires `input` and `change`, so the forms of Moodle work as they are. Multiple selects
 * and lists (`size`) keep the native control.
 *
 * Keyboard: Enter, Space and the arrows open it; the arrows, Home and End move, Enter and Space choose, a letter jumps to the
 * next option that starts with it, Escape and Tab close it.
 *
 * @module     local_multidash/common/selectmenu
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The selects that open the menu: the ones inside the root of the screens of the plugin. */
const SELECTOR = '.lmd select.form-select, .lmd select.custom-select';

/** @type {?{select: HTMLSelectElement, holder: HTMLElement, menu: HTMLElement, entries: Array}} The menu that is open. */
let current = null;
let installed = false;

/**
 * Whether a select opens the menu: one value, drawn as a single line, and enabled.
 *
 * @param {HTMLSelectElement} select The select.
 * @returns {boolean} Whether it does.
 */
const eligible = (select) => !select.multiple && select.size <= 1 && !select.disabled;

/**
 * Close the menu.
 *
 * @param {boolean} [restoreFocus] Whether the focus goes back to the select.
 */
const close = (restoreFocus = false) => {
    if (!current) {
        return;
    }
    const {select, holder} = current;
    holder.remove();
    select.removeAttribute('aria-expanded');
    current = null;
    if (restoreFocus) {
        select.focus();
    }
};

/**
 * Choose an option of the menu.
 *
 * @param {number} index The option, in the order of the menu.
 */
const choose = (index) => {
    if (!current) {
        return;
    }
    const {select, entries} = current;
    const entry = entries[index];
    if (!entry || entry.option.disabled) {
        return;
    }
    const changed = select.selectedIndex !== entry.option.index;
    select.selectedIndex = entry.option.index;
    if (changed) {
        select.dispatchEvent(new Event('input', {bubbles: true}));
        select.dispatchEvent(new Event('change', {bubbles: true}));
    }
    close(true);
};

/**
 * Move the focus to an option, skipping the disabled ones.
 *
 * @param {number} index The option; a negative one counts from the end.
 */
const activate = (index) => {
    if (!current) {
        return;
    }
    const {entries, menu} = current;
    const count = entries.length;
    for (let step = 0; step < count; step += 1) {
        const at = (index + step * (index >= 0 ? 1 : -1) + count * 2) % count;
        const entry = entries[at];
        if (entry && !entry.option.disabled) {
            entry.button.focus();
            entry.button.scrollIntoView({block: 'nearest'});
            return;
        }
    }
    menu.focus();
};

/**
 * Read the keys of the open menu.
 *
 * @param {KeyboardEvent} event The key.
 */
const keys = (event) => {
    if (!current) {
        return;
    }
    const {entries} = current;
    const at = entries.findIndex((entry) => entry.button === document.activeElement);
    const moves = {ArrowDown: at + 1, ArrowUp: at <= 0 ? -1 : at - 1, Home: 0, End: -1};
    if (event.key in moves) {
        event.preventDefault();
        activate(moves[event.key]);
    } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close(true);
    } else if (event.key === 'Tab') {
        close();
    } else if (event.key.length === 1 && /\S/.test(event.key)) {
        const letter = event.key.toLowerCase();
        const from = at + 1;
        const found = [...entries.slice(from), ...entries.slice(0, from)].find((entry) => !entry.option.disabled
            && (entry.option.textContent ?? '').trim().toLowerCase().startsWith(letter));
        if (found) {
            activate(entries.indexOf(found));
        }
    }
};

/**
 * Open the menu of a select, under it or, when there is no room below, above it.
 *
 * @param {HTMLSelectElement} select The select.
 */
const open = (select) => {
    close();
    // The menu is drawn at the end of the page, inside a root of the plugin so its styles reach it.
    const holder = document.createElement('div');
    holder.className = 'lmd';
    const menu = document.createElement('div');
    menu.className = 'dropdown-menu show';
    menu.dataset.region = 'select-menu';
    menu.setAttribute('role', 'listbox');
    menu.tabIndex = -1;
    const entries = [];
    const add = (option, parent) => {
        // A hidden option is the base state of a filter: the select says it, the list never offers it.
        if (option.hidden) {
            return;
        }
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `dropdown-item${option.selected ? ' active' : ''}`;
        button.setAttribute('role', 'option');
        button.setAttribute('aria-selected', String(option.selected));
        if (option.disabled) {
            button.classList.add('disabled');
            button.setAttribute('aria-disabled', 'true');
            button.tabIndex = -1;
        }
        button.textContent = option.textContent;
        parent.appendChild(button);
        entries.push({option, button});
    };
    for (const child of Array.from(select.children)) {
        if (child instanceof HTMLOptGroupElement) {
            const header = document.createElement('h6');
            header.className = 'dropdown-header';
            header.textContent = child.label;
            menu.appendChild(header);
            Array.from(child.children).forEach((option) => option instanceof HTMLOptionElement && add(option, menu));
        } else if (child instanceof HTMLOptionElement) {
            add(child, menu);
        }
    }
    holder.appendChild(menu);
    document.body.appendChild(holder);

    const box = select.getBoundingClientRect();
    menu.style.position = 'absolute';
    menu.style.minWidth = `${box.width}px`;
    menu.style.maxHeight = '20rem';
    menu.style.overflowY = 'auto';
    const height = menu.offsetHeight;
    const below = window.innerHeight - box.bottom;
    const top = below < height + 12 && box.top > height + 12 ? box.top - height - 2 : box.bottom + 2;
    const left = Math.max(0, Math.min(box.left, document.documentElement.clientWidth - menu.offsetWidth));
    menu.style.top = `${top + window.scrollY}px`;
    menu.style.left = `${left + window.scrollX}px`;
    select.setAttribute('aria-expanded', 'true');
    current = {select, holder, menu, entries};

    menu.addEventListener('click', (event) => {
        const button = event.target.closest('button.dropdown-item');
        const at = entries.findIndex((entry) => entry.button === button);
        if (at >= 0) {
            choose(at);
        }
    });
    menu.addEventListener('keydown', keys);
    const selected = entries.findIndex((entry) => entry.option.selected);
    activate(selected >= 0 ? selected : 0);
};

/**
 * Make the selects of the plugin open the menu. It is installed once per page, whatever calls it.
 */
export const install = () => {
    if (installed) {
        return;
    }
    installed = true;
    // On mousedown, before the browser opens its own list.
    document.addEventListener('mousedown', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) {
            return;
        }
        if (current && !current.menu.contains(target)) {
            const same = target.closest('select') === current.select;
            close();
            if (same) {
                event.preventDefault();
                return;
            }
        }
        const select = target.closest(SELECTOR);
        if (!select || !eligible(select)) {
            return;
        }
        event.preventDefault();
        select.focus();
        open(select);
    });
    document.addEventListener('keydown', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target || current) {
            return;
        }
        const select = target.closest(SELECTOR);
        if (select && eligible(select) && ['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
            event.preventDefault();
            open(select);
        }
    });
    window.addEventListener('resize', () => close());
    window.addEventListener('scroll', (event) => {
        if (current && !current.menu.contains(event.target)) {
            close();
        }
    }, {capture: true, passive: true});
};
