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
 * What each control of a list of dashboards does.
 *
 * @module     local_multidash/list/listeners
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import selectors from './selectors';
import {closeMenus, registerMenus, toggleMenu} from './menus';

/**
 * @typedef {Object} ListController
 * @property {Function} set Change what was asked of the list and draw it again.
 * @property {Function} reset Forget the search and the filter.
 * @property {Function} move Move a dashboard one place.
 * @property {Function} toggle Enable or disable a dashboard.
 * @property {Function} duplicate Copy a dashboard.
 * @property {Function} remove Ask to delete a dashboard.
 */

/**
 * Listen to the controls of the list.
 *
 * @param {HTMLElement} root The list.
 * @param {ListController} list What the controls ask for.
 */
export const registerListeners = (root, list) => {
    registerMenus(root);
    let typing = null;

    root.addEventListener('input', (event) => {
        const search = event.target.closest(selectors.actions.search);
        if (!search) {
            return;
        }
        clearTimeout(typing);
        typing = setTimeout(() => list.set({query: search.value.trim(), page: 0}), 200);
    });

    root.addEventListener('click', (event) => {
        const target = event.target.closest('[data-action]');
        if (!target || target.disabled) {
            return;
        }
        const row = target.closest(selectors.row);
        const id = row ? Number(row.dataset.id) : 0;
        switch (target.dataset.action) {
            case 'toggle-menu':
                toggleMenu(root, target);
                return;
            case 'clear-search':
                root.querySelector(selectors.actions.search).value = '';
                list.set({query: '', page: 0});
                break;
            case 'status':
                list.set({status: target.dataset.value, page: 0});
                break;
            case 'clear-status':
                list.set({status: '', page: 0});
                break;
            case 'reset':
                root.querySelector(selectors.actions.search).value = '';
                list.reset();
                break;
            case 'perpage':
                list.set({perpage: Number(target.dataset.value), page: 0});
                break;
            case 'page':
                list.set({page: Number(target.dataset.page)});
                break;
            case 'move':
                list.move(id, Number(target.dataset.direction));
                break;
            case 'toggle':
                list.toggle(id, target.dataset.enable === '1');
                break;
            case 'duplicate':
                list.duplicate(id);
                break;
            case 'delete':
                list.remove(id);
                break;
            default:
                return;
        }
        closeMenus(root);
    });
};
