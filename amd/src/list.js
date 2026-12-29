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
 * dashboard of the site and of its people, for whoever looks after them all. Every list is searched, filtered and paged by
 * the server, a page at a time, so it stays quick however many dashboards there are. What the list asks for is kept in the
 * address. A change is asked of the server, which answers with the first page of the list: the list draws it when it shows
 * that page, and otherwise asks for the page it shows.
 *
 * @module     local_multidash/list
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Templates from 'core/templates';
import Notification from 'core/notification';
import ModalDeleteCancel from 'core/modal_delete_cancel';
import ModalSaveCancel from 'core/modal_save_cancel';
import ModalEvents from 'core/modal_events';
import {add as addToast} from 'core/toast';
import {createText, escape} from './local/common/text';
import {install as installMenus} from './local/common/menu';
import {startDrag} from './local/common/dragsort';
import {fitHeight, stableColumns} from './local/common/table';
import {showModalForm} from './local/common/modalform';
import {startPending, whilePending} from './local/common/pending';
import {dropTooltips, holdTooltipsToPointer} from './local/common/tooltips';
import * as Repository from './repository';
import Selectors from './selectors';
import {FILTERS, parseState, stateQuery} from './local/list/listing';
import {startImport} from './local/list/importer';
import * as View from './local/list/view';

/** How long the address waits for the search to stop changing before it follows it, in milliseconds. */
const ADDRESS_DELAY = 300;

/** How long the list waits for the typing to stop before it asks the server, in milliseconds. */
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
    const ready = startPending('list:start');
    installMenus();
    const props = JSON.parse(holder.dataset.props);
    const {scope} = props;
    const text = createText(props.strings);
    const perpage = props.perpageoptions[0];
    // The list holds only the page on screen, with how many rows match, how many match each filter and whether the list has
    // anything to download.
    let rows = [];
    let total = 0;
    let counts = {};
    let exportable = false;
    let exportpeople = false;
    let searchTimer = 0;
    let searchDone = null;
    let state = parseState(window.location.search, perpage, props.perpageoptions);
    let busy = false;
    let dragging = false;
    let addressTimer = 0;
    let drawing = Promise.resolve();
    let keptFocus = null;

    const frame = await Templates.renderForPromise('local_multidash/list/page', View.page(props, text));
    Templates.replaceNodeContents(holder, frame.html, frame.js);
    const root = holder.querySelector(Selectors.list.root);
    const wrap = root.querySelector(Selectors.list.tableWrap);
    const search = root.querySelector(Selectors.list.search);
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
        const row = element?.closest?.(`${Selectors.list.tableWrap} ${Selectors.list.row}`);
        if (!row || !root.contains(row)) {
            return null;
        }
        if (element.closest('[data-menu]')) {
            return {id: row.dataset.id, action: '[data-menu-toggle]'};
        }
        if (element.dataset.action) {
            return {id: row.dataset.id, action: `[data-action="${element.dataset.action}"]`};
        }
        return {id: row.dataset.id, action: Selectors.list.rowHandle};
    };

    /**
     * Whether the list shows its first page, with the size it starts with and with no search or filter: the page a change
     * answers with.
     *
     * @returns {boolean}
     */
    const atFirstPage = () => state.query === '' && state.status === '' && state.page === 0 && state.perpage === perpage;

    /**
     * Get the page of the list, as the list asks for it now: the first page a change of this list answered with, when that is
     * the page the list shows, or else the page the server gives.
     *
     * @param {Object} [answer] What a change answered with.
     * @returns {Promise<void>}
     */
    const fetchPage = async(answer) => {
        const result = answer?.scope === scope && atFirstPage() ? answer : await Repository.getPage(scope, {
            search: state.query,
            filter: state.status,
            page: state.page,
            perpage: state.perpage,
        });
        rows = result.rows;
        total = result.total;
        state.page = result.page;
        counts = Object.fromEntries(result.counts.map((item) => [item.filter, item.count]));
        exportable = result.exportable;
        exportpeople = result.exportpeople;
    };

    /**
     * Draw the list as it is asked for now.
     *
     * @returns {Promise<void>}
     */
    const draw = async() => {
        const shown = {rows, page: state.page, total};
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
        Templates.replaceNode(root.querySelector(Selectors.list.foot), foot.html, foot.js);
        if (shown.total > 0) {
            keepColumns();
        }
        if (focus) {
            wrap.querySelector(`tr[data-id="${focus.id}"] ${focus.action}`)?.focus();
        }
        root.querySelectorAll(Selectors.list.chip).forEach((chip) => {
            const filter = chip.dataset.value;
            chip.setAttribute('aria-pressed', state.status === filter ? 'true' : 'false');
            chip.classList.toggle('active', state.status === filter);
            chip.querySelector(Selectors.list.chipCount).textContent = String(counts[filter] ?? 0);
        });
        const reset = root.querySelector(Selectors.list.clearFilters);
        reset.disabled = !narrowed();
        reset.classList.toggle('text-primary', narrowed());
        root.querySelector(Selectors.list.clearSearch).hidden = state.query === '';
        const exportAll = root.querySelector(Selectors.list.exportAll);
        if (exportAll) {
            exportAll.hidden = !exportable;
        }
        window.clearTimeout(addressTimer);
        addressTimer = window.setTimeout(() => {
            const url = window.location.pathname + stateQuery(state, perpage, window.location.search) + window.location.hash;
            window.history.replaceState(window.history.state, '', url);
        }, ADDRESS_DELAY);
    };

    /**
     * Get the page of the list and draw it, after any drawing that is on its way.
     *
     * @param {Object} [answer] What a change answered with, which is drawn when it is the page the list shows.
     * @returns {Promise<void>}
     */
    const redraw = (answer) => {
        drawing = drawing.then(async() => {
            await fetchPage(answer);
            return draw();
        }).catch(Notification.exception);
        return whilePending('list:draw', drawing);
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
     * Forget the search that waits for the typing to stop.
     */
    const dropSearch = () => {
        window.clearTimeout(searchTimer);
        searchDone?.();
        searchDone = null;
    };

    /**
     * Show that a change is on its way: the buttons of the list wait for it.
     *
     * @param {boolean} value Whether it is.
     */
    const setBusy = (value) => {
        busy = value;
        wrap.setAttribute('aria-busy', value ? 'true' : 'false');
        root.querySelectorAll(`${Selectors.list.tableWrap} button, ${Selectors.list.foot} button, ${Selectors.list.importButton}`)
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
     * Wait for a change, then draw the page of the list: the first page the change answers with, or the page the
     * server gives for the one the list shows. If the change fails, the list is drawn again as the server last gave it.
     *
     * @param {Promise<Object|undefined>} change The change, which answers with the first page of its list.
     * @param {string} [done] What says it was done, when it is worth saying.
     * @returns {Promise<void>}
     */
    const follow = async(change, done) => {
        // The buttons wait while the change is on its way, so the one that has the focus loses it; it gets it back after.
        keptFocus = focusOf() ?? keptFocus;
        setBusy(true);
        try {
            const answer = await change;
            setBusy(false);
            await redraw(answer);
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
     * Ask the server for a change and follow it until the list shows it.
     *
     * @param {Promise<Object|undefined>} change The change, which answers with the first page of its list.
     * @param {string} [done] What says it was done, when it is worth saying.
     * @returns {Promise<void>}
     */
    const run = (change, done) => whilePending('list:change', follow(change, done));

    /**
     * The row of a dashboard.
     *
     * @param {HTMLElement} element An element inside its line of the table.
     * @returns {Object|undefined}
     */
    const rowOf = (element) => {
        const id = Number(element.closest(Selectors.list.row)?.dataset.id);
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
            // The name is the text people typed, so it is escaped before it goes into the HTML of the dialog. The window of
            // the dashboard of someone else is drawn by a template, which escapes what it is given.
            body: row.others
                ? (await Templates.renderForPromise('local_multidash/list/delete_body', View.deleteBody(row, text))).html
                : `<p class="mb-0">${text(row.site ? 'delete_confirm' : 'delete_confirm_own', escape(row.name))}</p>`,
            removeOnClose: true,
        });
        modal.getRoot()[0].classList.add('lmd');
        modal.getRoot().on(ModalEvents.delete, () => {
            const notify = modal.getRoot()[0].querySelector(Selectors.list.notifyOwner)?.checked ?? false;
            run(Repository.deleteDashboard(row.id, scope, notify).then((answer) => {
                if (answer.noticefailed) {
                    addToast(text('toast_notice_failed'), {type: 'warning'});
                }
                return answer;
            }), text('toast_deleted'));
        });
        modal.show();
    };

    /**
     * Ask before following a link of export whose file would hold data of people.
     *
     * @param {Event} event The click.
     * @param {HTMLElement} link What was clicked, which is a link of export of every dashboard or of one row, or something else.
     * @param {Object|undefined} row The row of what was clicked, when it is in one.
     */
    const guardExport = (event, link, row) => {
        const {action} = link.dataset;
        if ((action === 'export' && exportpeople) || (action === 'export-row' && row?.people)) {
            event.preventDefault();
            confirmExport(link.href, link.closest('[data-menu]')?.querySelector('[data-menu-toggle]') ?? link);
        }
    };

    /**
     * Say which data of people a download holds, and download it if the person still wants it.
     *
     * @param {string} url Where the file is downloaded.
     * @param {HTMLElement} returnElement What has the focus back once the window closes.
     */
    const confirmExport = async(url, returnElement) => {
        const modal = await ModalSaveCancel.create({
            title: `<span class="d-inline-flex align-items-center gap-2"><span class="icon-box text-info">${
                text('pix:i/export')}</span><span>${text('export_people_title')}</span></span>`,
            body: `<p class="mb-0">${text('export_people_confirm')}</p>`,
            removeOnClose: true,
            returnElement,
        });
        modal.setSaveButtonText(text('export_people_continue'));
        modal.getRoot()[0].classList.add('lmd');
        modal.getRoot().on(ModalEvents.save, () => window.location.assign(`${url}&confirm=1`));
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
                    run(Repository.moveDashboard(row.id, places));
                }
            },
        }, event);
    };

    search.addEventListener('input', () => {
        dropSearch();
        searchDone = startPending('list:search');
        // The server is asked once the typing stops, not at every key.
        searchTimer = window.setTimeout(() => {
            set({query: search.value.trim()});
            dropSearch();
        }, SEARCH_DELAY);
    });
    search.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
        }
    });

    root.addEventListener('click', (event) => {
        const target = event.target.closest(Selectors.list.actionable);
        if (!target || !root.contains(target) || target.disabled) {
            return;
        }
        if (target.dataset.filter !== undefined) {
            set({status: target.dataset.value});
            return;
        }
        const row = rowOf(target);
        guardExport(event, target, row);
        switch (target.dataset.action) {
            case 'clear-search':
                dropSearch();
                search.value = '';
                set({query: ''});
                search.focus();
                break;
            case 'clearfilters':
                dropSearch();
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
                        const result = await Repository.importDashboards(scope, draftid, include, replacements, enable);
                        setBusy(false);
                        await redraw(result);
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
                    }, () => run(Promise.resolve(), text('toast_saved')));
                }
                break;
            case 'toggle':
                if (row) {
                    run(Repository.setEnabled(row.id, !row.enabled), text(row.enabled ? 'toast_disabled' : 'toast_enabled'));
                }
                break;
            case 'duplicate':
                if (row) {
                    run(Repository.duplicateDashboard(row.id), text('toast_duplicated'));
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
        const handle = event.target.closest(Selectors.list.rowHandle);
        const row = handle && !handle.disabled && event.button === 0 ? rowOf(handle) : null;
        if (row) {
            drag(row, event);
        }
    });
    wrap.addEventListener('keydown', (event) => {
        const handle = event.target.closest(Selectors.list.rowHandle);
        const places = {ArrowUp: -1, ArrowDown: 1}[event.key] ?? 0;
        if (!handle || handle.disabled || places === 0) {
            return;
        }
        event.preventDefault();
        const line = handle.closest('tr');
        const sibling = places < 0 ? line.previousElementSibling : line.nextElementSibling;
        const row = rowOf(handle);
        if (sibling && row) {
            run(Repository.moveDashboard(row.id, places));
        }
    });

    if (!FILTERS[scope].includes(state.status)) {
        state.status = '';
    }
    redraw();
    ready();
};
