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
 * A list of dashboards: the head of the page with its actions, and the list with its search, a chip for each part of the list
 * with how many dashboards it holds, which shows only them when it is chosen, its pager and the actions of each row. The same
 * page lists the dashboards of the site, for whoever manages them, the dashboards a person made for themselves, and every
 * dashboard of the site and of its people, for whoever looks after them all. The lists of the site and of one's own are
 * filtered and paged here; the list of every dashboard, which grows with the people of the site, is searched, filtered and
 * paged by the server, a page at a time. What the list asks for is kept in the address; a change is asked of the server, and
 * the list is drawn again as it is now.
 *
 * @module     local_multidash/list/index
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Templates from 'core/templates';
import Notification from 'core/notification';
import ModalDeleteCancel from 'core/modal_delete_cancel';
import ModalEvents from 'core/modal_events';
import {add as addToast} from 'core/toast';
import {createText, escape} from '../common/text';
import {install as installMenus} from '../common/menu';
import {startDrag} from '../common/dragsort';
import {fitHeight, stableColumns} from '../common/table';
import {showModalForm} from '../common/modalform';
import {dropTooltips, holdTooltipsToPointer} from '../common/tooltips';
import {FILTERS, matches, paginate, parseState, stateQuery} from './listing';
import {startImport} from './importer';
import * as Services from './services';
import * as View from './view';

/** How long the address waits for the search to stop changing before it follows it, in milliseconds. */
const ADDRESS_DELAY = 300;

/** How long a list the server searches waits for the typing to stop before it asks, in milliseconds. */
const SEARCH_DELAY = 300;

/**
 * Take over the element a list is drawn in.
 *
 * @param {string} selector Where the list is.
 */
export const init = async(selector) => {
    holdTooltipsToPointer();
    const holder = document.querySelector(selector);
    if (!holder || holder.dataset.ready) {
        return;
    }
    holder.dataset.ready = '1';
    installMenus();
    const props = JSON.parse(holder.dataset.props);
    const {scope} = props;
    const text = createText(props.strings);
    const perpage = props.perpageoptions[0];
    // A list the server pages (every dashboard) holds only the page on screen, with how many rows match and how many match
    // each filter; any other list holds every row and works them out itself.
    const paged = Boolean(props.paged);
    let rows = props.rows;
    let total = 0;
    let counts = {};
    let searchTimer = 0;
    let state = parseState(window.location.search, perpage, props.perpageoptions);
    let busy = false;
    let dragging = false;
    let addressTimer = 0;
    let drawing = Promise.resolve();
    let keptFocus = null;

    const frame = await Templates.renderForPromise('local_multidash/list/page', View.page(props, text));
    Templates.replaceNodeContents(holder, frame.html, frame.js);
    const root = holder.querySelector('[data-region="dashboards"]');
    const wrap = root.querySelector('[data-region="tablewrap"]');
    const search = root.querySelector('[data-action="search"]');
    search.value = state.query;
    fitHeight(wrap);
    const keepColumns = stableColumns(wrap);

    /**
     * Whether the list is searched or filtered.
     *
     * @returns {boolean}
     */
    const narrowed = () => state.query !== '' || state.status !== '';

    /**
     * Where the focus is, as a row and an action, to give it back once the list is drawn again.
     *
     * @returns {?{id: string, action: string}}
     */
    const focusOf = () => {
        const element = document.activeElement;
        const row = element?.closest?.('[data-region="tablewrap"] tr[data-id]');
        if (!row || !root.contains(row)) {
            return null;
        }
        if (element.closest('[data-menu]')) {
            return {id: row.dataset.id, action: '[data-menu-toggle]'};
        }
        if (element.dataset.action) {
            return {id: row.dataset.id, action: `[data-action="${element.dataset.action}"]`};
        }
        return {id: row.dataset.id, action: '[data-region="row-handle"]'};
    };

    /**
     * Ask the server for the page of a list it pages, as the list asks for it now.
     *
     * @returns {Promise<void>}
     */
    const fetchPage = async() => {
        const result = await Services.getPage(scope, {search: state.query, filter: state.status, page: state.page,
            perpage: state.perpage});
        rows = result.rows;
        total = result.total;
        state.page = result.page;
        counts = Object.fromEntries(result.counts.map((item) => [item.filter, item.count]));
    };

    /**
     * How many rows answer to a filter with the search of now.
     *
     * @param {string} filter The filter, or an empty text for every row.
     * @returns {number}
     */
    const countOf = (filter) => (paged ? counts[filter] ?? 0
        : rows.filter((row) => matches(row, {...state, status: filter})).length);

    /**
     * Draw the list as it is asked for now.
     *
     * @returns {Promise<void>}
     */
    const draw = async() => {
        const shown = paged ? {rows, page: state.page, total}
            : paginate(rows.filter((row) => matches(row, state)), state.page, state.perpage);
        state.page = shown.page;
        const focus = focusOf() ?? keptFocus;
        keptFocus = null;
        const [body, foot] = await Promise.all([
            shown.total === 0
                ? Templates.renderForPromise('local_multidash/list/empty', View.empty(scope, narrowed(), text))
                : Templates.renderForPromise('local_multidash/list/table', View.table(props, shown.rows,
                    {sortable: !narrowed() && scope !== 'all', busy}, text)),
            Templates.renderForPromise('local_multidash/list/pager', View.pager(shown.page, state.perpage, shown.total, text,
                props.perpageoptions)),
        ]);
        dropTooltips(wrap);
        Templates.replaceNodeContents(wrap, body.html, body.js);
        Templates.replaceNode(root.querySelector('[data-region="foot"]'), foot.html, foot.js);
        if (shown.total > 0) {
            keepColumns();
        }
        if (focus) {
            wrap.querySelector(`tr[data-id="${focus.id}"] ${focus.action}`)?.focus();
        }
        root.querySelectorAll('[data-region="chips"] [data-filter]').forEach((chip) => {
            const filter = chip.dataset.value;
            chip.setAttribute('aria-pressed', state.status === filter ? 'true' : 'false');
            chip.classList.toggle('active', state.status === filter);
            chip.querySelector('[data-region="chip-count"]').textContent = String(countOf(filter));
        });
        const reset = root.querySelector('[data-region="filters"] [data-action="clearfilters"]');
        reset.disabled = !narrowed();
        reset.classList.toggle('text-primary', narrowed());
        root.querySelector('[data-action="clear-search"]').hidden = state.query === '';
        const exportAll = root.querySelector('[data-action="export"]');
        if (exportAll) {
            exportAll.hidden = !rows.some((row) => row.canedit && !row.standard);
        }
        window.clearTimeout(addressTimer);
        addressTimer = window.setTimeout(() => {
            const url = window.location.pathname + stateQuery(state, perpage, window.location.search) + window.location.hash;
            window.history.replaceState(window.history.state, '', url);
        }, ADDRESS_DELAY);
    };

    /**
     * Draw the list again, after any drawing that is on its way; a list the server pages asks for its page first.
     *
     * @returns {Promise<void>}
     */
    const redraw = () => {
        drawing = drawing.then(async() => {
            if (paged) {
                await fetchPage();
            }
            return draw();
        }).catch(Notification.exception);
        return drawing;
    };

    /**
     * Change what the list asks for and draw it; any change but the page goes back to the first page.
     *
     * @param {Object} changes What changes.
     */
    const set = (changes) => {
        state = {...state, page: 0, ...changes};
        redraw();
    };

    /**
     * Show that a change is on its way: the buttons of the list wait for it.
     *
     * @param {boolean} value Whether it is.
     */
    const setBusy = (value) => {
        busy = value;
        wrap.setAttribute('aria-busy', value ? 'true' : 'false');
        root.querySelectorAll('[data-region="tablewrap"] button, [data-region="foot"] button, [data-action="import"]')
            .forEach((button) => {
                if (value) {
                    button.dataset.wasDisabled = button.disabled ? '1' : '';
                    button.disabled = true;
                } else if (button.dataset.wasDisabled !== undefined) {
                    button.disabled = button.dataset.wasDisabled === '1';
                    delete button.dataset.wasDisabled;
                }
            });
    };

    /**
     * Ask the server for a change and draw the list it answers with; a list the server pages asks for its page again. If the
     * change fails, the list is drawn again as the server last gave it.
     *
     * @param {Promise<Array>} change The change, which resolves to the rows of the list.
     * @param {string} [done] What says it was done, when it is worth saying.
     * @returns {Promise<void>}
     */
    const run = async(change, done) => {
        // The buttons wait while the change is on its way, so the one that has the focus loses it; it gets it back after.
        keptFocus = focusOf() ?? keptFocus;
        setBusy(true);
        try {
            const changed = await change;
            if (!paged) {
                rows = changed;
            }
            setBusy(false);
            await redraw();
            if (done) {
                addToast(done, {type: 'success'});
            }
        } catch (error) {
            setBusy(false);
            addToast(text('toast_error'), {type: 'danger'});
            // What the page changed before the answer, as the place of a dragged row, goes back to what the server has.
            drawing = drawing.then(draw).catch(Notification.exception);
            await drawing;
        }
    };

    /**
     * The row of a dashboard.
     *
     * @param {HTMLElement} element An element inside its line of the table.
     * @returns {Object|undefined}
     */
    const rowOf = (element) => {
        const id = Number(element.closest('tr[data-id]')?.dataset.id);
        return rows.find((row) => row.id === id);
    };

    /**
     * Ask before deleting a dashboard, and delete it.
     *
     * @param {Object} row The dashboard.
     */
    const remove = async(row) => {
        const modal = await ModalDeleteCancel.create({
            title: `<span class="d-inline-flex align-items-center gap-2"><span class="icon-box text-danger">${
                text('pix:i/risk_xss')}</span><span>${text('delete_title')}</span></span>`,
            // The name is the text people typed, so it is escaped before it goes into the HTML of the dialog.
            body: `<p class="mb-0">${text(row.site ? 'delete_confirm' : 'delete_confirm_own', escape(row.name))}</p>`,
            removeOnClose: true,
        });
        modal.getRoot()[0].classList.add('lmd');
        modal.getRoot().on(ModalEvents.delete, () => run(Services.deleteDashboard(row.id, scope), text('toast_deleted')));
        modal.show();
    };

    /**
     * Start dragging a dashboard by its handle; where it is let go is kept, as so many places up or down.
     *
     * @param {Object} row The dashboard.
     * @param {PointerEvent} event The pointer pressing the handle.
     */
    const drag = (row, event) => {
        const body = wrap.querySelector('tbody');
        if (busy || dragging || !body) {
            return;
        }
        event.preventDefault();
        const ids = () => Array.from(body.rows).map((line) => line.dataset.id);
        startDrag({
            id: String(row.id),
            ids,
            element: (id) => body.querySelector(`tr[data-id="${id}"]`),
            onStart: () => {
                dragging = true;
            },
            onMove: (order) => order.forEach((id) => body.appendChild(body.querySelector(`tr[data-id="${id}"]`))),
            onEnd: () => {
                dragging = false;
            },
            onDrop: (before, after) => {
                const places = after.indexOf(String(row.id)) - before.indexOf(String(row.id));
                if (places !== 0) {
                    run(Services.moveDashboard(row.id, places));
                }
            },
        }, event);
    };

    search.addEventListener('input', () => {
        window.clearTimeout(searchTimer);
        if (paged) {
            // The server is asked once the typing stops, not at every key.
            searchTimer = window.setTimeout(() => set({query: search.value.trim()}), SEARCH_DELAY);
        } else {
            set({query: search.value.trim()});
        }
    });
    search.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
        }
    });

    root.addEventListener('click', (event) => {
        const target = event.target.closest('[data-action], [data-filter]');
        if (!target || !root.contains(target) || target.disabled) {
            return;
        }
        if (target.dataset.filter !== undefined) {
            set({status: target.dataset.value});
            return;
        }
        const row = rowOf(target);
        switch (target.dataset.action) {
            case 'clear-search':
                window.clearTimeout(searchTimer);
                search.value = '';
                set({query: ''});
                search.focus();
                break;
            case 'clearfilters':
                window.clearTimeout(searchTimer);
                search.value = '';
                set({query: '', status: ''});
                break;
            case 'perpage':
                set({perpage: Number(target.dataset.value)});
                break;
            case 'page':
                state = {...state, page: Number(target.dataset.page)};
                redraw();
                break;
            case 'import':
                startImport(scope, target, async(draftid, include, replacements, enable) => {
                    setBusy(true);
                    try {
                        const result = await Services.importDashboards(scope, draftid, include, replacements, enable);
                        rows = result.rows;
                        setBusy(false);
                        await redraw();
                        addToast(text('toast_imported', result.created.length), {type: 'success'});
                        return result.created;
                    } catch (error) {
                        setBusy(false);
                        addToast(text('toast_error'), {type: 'danger'});
                        throw error;
                    }
                }, text);
                break;
            case 'audience':
                if (row) {
                    showModalForm({
                        formClass: 'local_multidash\\form\\audience_form',
                        args: {id: row.id},
                        title: text('audience_title', escape(row.name)),
                        returnFocus: target,
                    }, () => run(paged ? Promise.resolve(rows) : Services.getDashboards(scope), text('toast_saved')));
                }
                break;
            case 'toggle':
                if (row) {
                    run(Services.setEnabled(row.id, !row.enabled), text(row.enabled ? 'toast_disabled' : 'toast_enabled'));
                }
                break;
            case 'duplicate':
                if (row) {
                    run(Services.duplicateDashboard(row.id), text('toast_duplicated'));
                }
                break;
            case 'delete':
                if (row) {
                    remove(row);
                }
                break;
        }
    });

    wrap.addEventListener('pointerdown', (event) => {
        const handle = event.target.closest('[data-region="row-handle"]');
        const row = handle && !handle.disabled && event.button === 0 ? rowOf(handle) : null;
        if (row) {
            drag(row, event);
        }
    });
    wrap.addEventListener('keydown', (event) => {
        const handle = event.target.closest('[data-region="row-handle"]');
        const places = {ArrowUp: -1, ArrowDown: 1}[event.key] ?? 0;
        if (!handle || handle.disabled || places === 0) {
            return;
        }
        event.preventDefault();
        const line = handle.closest('tr');
        const sibling = places < 0 ? line.previousElementSibling : line.nextElementSibling;
        const row = rowOf(handle);
        if (sibling && row) {
            run(Services.moveDashboard(row.id, places));
        }
    });

    if (!FILTERS[scope].includes(state.status)) {
        state.status = '';
    }
    redraw();
};
