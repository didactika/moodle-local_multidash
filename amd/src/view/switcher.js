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
 * The check "Remember my choice" at the foot of the menu of a dashboard. The server draws it as a link that saves and
 * comes back to the page; here it turns over in place and saves in the background, and the menu stays open. When saving fails it
 * turns back.
 *
 * @module     local_multidash/view/switcher
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Ajax from 'core/ajax';
import Notification from 'core/notification';
import {holdTooltipsToPointer} from '../common/tooltips';

/**
 * Show the check on or off, with its link turning it the other way, for whoever opens it in a new tab.
 *
 * @param {HTMLAnchorElement} item The check.
 * @param {boolean} on Whether it is on.
 */
const show = (item, on) => {
    item.setAttribute('aria-checked', String(on));
    const url = new URL(item.href);
    url.searchParams.set('remember', on ? '0' : '1');
    item.href = url.toString();
};

/**
 * Turn the check over and save it. A click while it saves is let go: the check already shows what will be saved.
 *
 * @param {HTMLAnchorElement} item The check.
 */
const turn = async(item) => {
    if (item.getAttribute('aria-busy') === 'true') {
        return;
    }
    const on = item.getAttribute('aria-checked') !== 'true';
    show(item, on);
    item.setAttribute('aria-busy', 'true');
    try {
        const [request] = Ajax.call([{methodname: 'local_multidash_set_remember', args: {remember: on}}]);
        show(item, (await request).remember);
    } catch (error) {
        show(item, !on);
        Notification.exception(error);
    } finally {
        item.removeAttribute('aria-busy');
    }
};

/**
 * Start the check of every menu of the page. The events are caught on the menu, before they reach the page, where
 * Bootstrap would close it.
 */
export const init = () => {
    holdTooltipsToPointer();
    document.querySelectorAll('[data-region="local_multidash-switcher"]').forEach((menu) => {
        menu.addEventListener('click', (event) => {
            // The help of the check is read in its tooltip, and the menu stays open.
            if (event.target instanceof Element && event.target.closest('[data-action="remember-help"]')) {
                event.preventDefault();
                event.stopPropagation();
                return;
            }
            const item = event.target instanceof Element ? event.target.closest('[data-action="remember"]') : null;
            if (item) {
                event.preventDefault();
                event.stopPropagation();
                turn(item);
            }
        });
        // A check turns with the space bar too, which on a link would scroll the page and close the menu.
        menu.addEventListener('keydown', (event) => {
            const item = event.target instanceof Element ? event.target.closest('[data-action="remember"]') : null;
            if (item && event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                turn(item);
            }
        });
    });
};
