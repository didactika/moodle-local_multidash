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
 * A list of dashboards: the ones of the site, or the ones the person made. The page comes drawn with its first page; this module
 * searches, filters and pages the rows in the browser, keeps what was asked in the address, and asks the server for every change,
 * which answers with the list as it is now.
 *
 * @module     local_multidash/list/index
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getString} from 'core/str';
import {add as addToast} from 'core/toast';
import ModalDeleteCancel from 'core/modal_delete_cancel';
import ModalEvents from 'core/modal_events';
import Templates from 'core/templates';
import Notification from 'core/notification';
import selectors from './selectors';
import {matches, narrowed, paginate, parseState, stateQuery} from './listing';
import {registerListeners} from './listeners';
import {renderPager, renderRows} from './templates';
import * as Services from './services';

/**
 * Take over a list drawn by the template local_multidash/list/page.
 *
 * @param {string} selector Where the list is.
 */
export const init = (selector) => {
    const root = document.querySelector(selector);
    if (!root || root.dataset.ready) {
        return;
    }
    root.dataset.ready = '1';
    const site = root.dataset.scope === 'site';
    const perpage = Number(root.dataset.perpage);
    let rows = JSON.parse(root.dataset.rows);
    let state = parseState(window.location.search, perpage);
    let drawing = Promise.resolve();

    /**
     * Draw the list as it is asked for now.
     *
     * @returns {Promise<void>}
     */
    const draw = async() => {
        const isnarrowed = narrowed(state);
        const found = rows.filter((row) => matches(row, state));
        const paged = paginate(found, state.page, state.perpage);
        state.page = paged.page;
        const last = rows.length - 1;
        const shown = paged.rows.map((row) => {
            const index = rows.indexOf(row);
            return {...row, canup: !isnarrowed && index > 0, candown: !isnarrowed && index < last};
        });
        const [body, pager, message, statusLabel] = await Promise.all([
            renderRows(shown, site),
            renderPager(paged, state.perpage),
            getString(isnarrowed ? 'no_dashboards_filtered' : `no_dashboards_${root.dataset.scope}`, 'local_multidash'),
            getString(state.status ? `status_${state.status}` : 'filter_status', 'local_multidash'),
        ]);
        Templates.replaceNodeContents(root.querySelector(selectors.regions.rows), body.html, body.js);
        Templates.replaceNodeContents(root.querySelector(selectors.regions.pagerHolder), pager.html, pager.js);

        root.querySelector(selectors.regions.table).hidden = paged.total === 0;
        root.querySelector(selectors.regions.empty).hidden = paged.total > 0;
        root.querySelector(selectors.regions.emptyMessage).textContent = message;
        root.querySelectorAll(selectors.actions.reset).forEach((button) => {
            button.disabled = !isnarrowed;
            if (button.closest(selectors.regions.empty)) {
                button.hidden = !isnarrowed;
            }
        });
        const search = root.querySelector(selectors.actions.search);
        if (search.value.trim() !== state.query) {
            search.value = state.query;
        }
        root.querySelector(selectors.actions.clearSearch).hidden = state.query === '';
        const label = root.querySelector(selectors.regions.statusLabel);
        if (label) {
            label.textContent = statusLabel;
            root.querySelector(selectors.actions.clearStatus).hidden = state.status === '';
            root.querySelectorAll(selectors.actions.status).forEach((option) => {
                option.setAttribute('aria-selected', option.dataset.value === state.status ? 'true' : 'false');
            });
        }
        const query = stateQuery(state, perpage, window.location.search);
        window.history.replaceState(null, '', window.location.pathname + query);
    };

    /**
     * Draw the list again, after any drawing that is on its way.
     */
    const redraw = () => {
        drawing = drawing.then(draw).catch(Notification.exception);
    };

    /**
     * Ask the server for a change and draw the list it answers with.
     *
     * @param {Promise<Array>} change The change, which resolves to the rows of the list.
     * @param {string} [done] Name of the text that says it was done.
     */
    const run = async(change, done) => {
        const wrap = root.querySelector(selectors.regions.tablewrap);
        wrap.setAttribute('aria-busy', 'true');
        try {
            rows = await change;
            redraw();
            await drawing;
            if (done) {
                addToast(await getString(done, 'local_multidash'), {type: 'success'});
            }
        } catch (error) {
            addToast(await getString('toast_error', 'local_multidash'), {type: 'danger'});
        } finally {
            wrap.setAttribute('aria-busy', 'false');
        }
    };

    /**
     * The row of a dashboard.
     *
     * @param {number} id Id of the dashboard.
     * @returns {Object|undefined}
     */
    const find = (id) => rows.find((row) => row.id === id);

    registerListeners(root, {
        set: (changes) => {
            state = {...state, ...changes};
            redraw();
        },
        reset: () => {
            state = {...state, query: '', status: '', page: 0};
            redraw();
        },
        move: (id, direction) => run(Services.moveDashboard(id, direction)),
        toggle: (id, enabled) => run(Services.setEnabled(id, enabled), enabled ? 'toast_enabled' : 'toast_disabled'),
        duplicate: (id) => run(Services.duplicateDashboard(id), 'toast_duplicated'),
        remove: async(id) => {
            const row = find(id);
            if (!row) {
                return;
            }
            const modal = await ModalDeleteCancel.create({
                title: getString('delete_title', 'local_multidash'),
                body: getString(site ? 'delete_confirm' : 'delete_confirm_own', 'local_multidash', row.name),
                removeOnClose: true,
                show: true,
            });
            modal.getRoot().on(ModalEvents.delete, () => run(Services.deleteDashboard(id), 'toast_deleted'));
        },
    });

    if (narrowed(state) || state.page > 0 || state.perpage !== perpage) {
        redraw();
    }
};
