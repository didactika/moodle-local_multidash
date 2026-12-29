/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A list of dashboards: the head of the page with its actions, and the list with its search, a chip for each part of the list
 * with how many dashboards it holds, which shows only them when it is chosen, its pager and the actions of each row. The same
 * page lists the dashboards of the site, for whoever
 * manages them, the dashboards a person made for themselves, and every dashboard of the site and of its people, for whoever
 * looks after them all. Every list is searched, filtered and paged by the server, a page at a time, so it stays quick however
 * many dashboards there are. A change answers with the first page of the list: the list draws it when it shows that page,
 * and otherwise asks for the page it shows.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useId, useMemo, useRef, useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import ErrorBoundary from './components/common/ErrorBoundary';
import DashboardTable from './components/dashboards/DashboardTable';
import ImportReview, {Steps} from './components/dashboards/ImportReview';
import ListFilters from './components/dashboards/ListFilters';
import ListHeader from './components/dashboards/ListHeader';
import {Dialog, Empty, Pager, TableBox} from './components/common/ui';
import {createText, escape} from './engine/text';
import {startDrag} from './engine/dragsort';
import {showModalForm} from './engine/modalform';
import {startPending, whilePending} from './engine/pending';
import {addToast} from './engine/toast';
import {useListState} from './hooks/useListState';
import {FILTERS} from './lib/listing';
import {deleteDashboard, duplicateDashboard, getPage, importDashboards, moveDashboard, setEnabled} from './repository';
import type {DashboardRow, DashboardsProps, ImportUpload, ServerPage} from './types';

/** How long the list waits for the typing to stop before it asks the server, in milliseconds. */
const SEARCH_DELAY = 300;

/** What the list shows until the server answers for the first time. */
const NOTHING: Omit<ServerPage, 'scope'> = {rows: [], page: 0, total: 0, counts: {}, exportable: false, exportPeople: false};

const Dashboards = (props: DashboardsProps) => {
    const {scope, urls, perPageOptions} = props;
    const text = useMemo(() => createText(props.strings), [props.strings]);
    const list = useListState(perPageOptions[0], perPageOptions);
    const [busy, setBusy] = useState(false);
    const [removing, setRemoving] = useState<DashboardRow | null>(null);
    const [notify, setNotify] = useState(true);
    // The address of a download that waits to be confirmed, since its file holds data of people.
    const [exporting, setExporting] = useState('');
    const notifyId = useId();
    const [order, setOrder] = useState<number[] | null>(null);
    const [dragging, setDragging] = useState<number | null>(null);
    const [upload, setUpload] = useState<ImportUpload | null>(null);
    const importButton = useRef<HTMLButtonElement>(null);
    const dragOrder = useRef<number[]>([]);
    // The list holds only the page on screen, with how many rows match, how many match each filter and whether the list has
    // anything to download.
    const [server, setServer] = useState<ServerPage | null>(null);
    // What the list asks for now, read by the answers that come after it changed.
    const asking = useRef(list.state);
    asking.current = list.state;
    // The number of the last page asked for: only its answer is drawn, so a slower answer to an older question never
    // replaces it.
    const asked = useRef(0);
    // What the search field holds, which the list asks for once the typing stops.
    const [typed, setTyped] = useState(list.state.query);
    const searchTimer = useRef<number | undefined>(undefined);
    // What tells Behat that the typing is over, while the list waits for it.
    const searchDone = useRef<() => void>(() => undefined);

    /**
     * Get the page of the list, as the list asks for it now: the first page a change of this list answered with, when that is
     * the page the list shows, or else the page the server gives. Only the answer to the last question is drawn.
     *
     * @param answer What a change answered with.
     */
    const showPage = async(answer?: ServerPage): Promise<void> => {
        const ticket = ++asked.current;
        const {query, status, page: at, perpage} = asking.current;
        const first = query === '' && status === '' && at === 0 && perpage === perPageOptions[0];
        const result = answer?.scope === scope && first ? answer
            : await getPage(scope, {search: query, filter: status, page: at, perpage});
        if (ticket === asked.current) {
            setServer(result);
        }
    };

    /**
     * Stop waiting for the typing to stop.
     */
    const stopWaiting = (): void => {
        window.clearTimeout(searchTimer.current);
        searchDone.current();
    };

    useEffect(() => {
        const ticket = asked.current + 1;
        setBusy(true);
        void whilePending('list:page', () => showPage())
            .catch(() => ticket === asked.current && void addToast(text('toast_error'), {type: 'danger'}))
            .finally(() => ticket === asked.current && setBusy(false));
    }, [list.state.query, list.state.status, list.state.page, list.state.perpage]);

    useEffect(() => stopWaiting, []);

    const page = server ?? NOTHING;
    // While a dashboard is dragged, and until the server answers, the rows of the page are in the order it was left in.
    const shown = order ? order.map((id) => page.rows.find((row) => row.id === id)).filter((row) => row !== undefined) : page.rows;
    const narrowed = list.state.query !== '' || list.state.status !== '';

    /**
     * Follow what is typed in the search, once the typing stops.
     *
     * @param value What the field holds.
     */
    const search = (value: string): void => {
        setTyped(value);
        stopWaiting();
        searchDone.current = startPending('list:search');
        searchTimer.current = window.setTimeout(() => {
            // The page is asked for before the wait ends, so Behat never finds a moment with nothing on its way.
            flushSync(() => list.set({query: value.trim()}));
            searchDone.current();
        }, SEARCH_DELAY);
    };

    /**
     * Clear the search and the filters.
     */
    const reset = (): void => {
        stopWaiting();
        setTyped('');
        list.reset();
    };

    /**
     * Ask the server for a change, then show the page of the list: the first page the change answers with, or the page the
     * server gives for the one the list shows. A dragged row keeps its place until the page comes.
     *
     * @param change The change, which answers with the first page of its list.
     * @param done The text that says it was done, when it is worth saying.
     */
    const run = async(change: Promise<ServerPage | undefined>, done?: string): Promise<void> => {
        setBusy(true);
        try {
            await whilePending('list:change', async() => showPage(await change));
            if (done) {
                void addToast(done, {type: 'success'});
            }
        } catch {
            void addToast(text('toast_error'), {type: 'danger'});
        } finally {
            setBusy(false);
        }
    };

    /**
     * Start dragging a dashboard by its handle; where it is let go is kept, as so many places up or down.
     *
     * @param row The dashboard.
     * @param event The pointer pressing the handle.
     */
    const drag = (row: DashboardRow, event: ReactPointerEvent<HTMLButtonElement>): void => {
        if (busy || event.button !== 0) {
            return;
        }
        event.preventDefault();
        dragOrder.current = page.rows.map((item) => item.id);
        startDrag({
            id: String(row.id),
            ids: () => dragOrder.current.map(String),
            element: (id) => document.querySelector<HTMLElement>(`[data-region="dashboards"] tr[data-id="${id}"]`),
            onStart: () => setDragging(row.id),
            onMove: (ids) => {
                dragOrder.current = ids.map(Number);
                setOrder(dragOrder.current);
            },
            onEnd: () => setDragging(null),
            onDrop: (before, after) => {
                const places = after.indexOf(String(row.id)) - before.indexOf(String(row.id));
                if (places === 0) {
                    setOrder(null);
                    return;
                }
                void run(moveDashboard(row.id, places)).finally(() => setOrder(null));
            },
        }, event);
    };

    /**
     * The first step of an import: the file, in a form of Moodle, which answers with what importing it would do.
     */
    const chooseFile = (): void => {
        setUpload(null);
        void showModalForm<ImportUpload>({
            formClass: 'local_multidash\\form\\import_form',
            args: {scope},
            // The title of a dialog of Moodle is HTML: the icon of the import goes with it, as in the other two steps.
            title: `<span class="d-inline-flex align-items-center gap-2"><span class="icon-box text-success">${
                text('pix:i/import')}</span><span>${text('import_title')}</span></span>`,
            // The steps and what to do, across the dialog as in the review, over the field of the file.
            lead: (container) => createRoot(container).render(<>
                <Steps current={0} text={text} />
                <p className="text-muted">{text('import_hint')}</p>
            </>),
            saveLabel: text('import_read'),
            returnFocus: importButton.current,
        }, (result) => setUpload(result));
    };

    /**
     * The last step of an import: create the dashboards chosen and draw the list as it is now.
     *
     * @param include The places in the file of the dashboards to create.
     * @param replacements The target chosen in place of each one this site does not have.
     * @param enable Whether dashboards of the site are turned on at once.
     * @returns The names of the new dashboards.
     */
    const runImport = async(include: number[], replacements: Record<number, number>, enable: boolean): Promise<string[]> => {
        if (!upload) {
            return [];
        }
        setBusy(true);
        try {
            const result = await whilePending('list:import', async() => {
                const answer = await importDashboards(scope, upload.draftid, include, replacements, enable);
                await showPage(answer.page);
                return answer;
            });
            void addToast(text('toast_imported', result.created.length), {type: 'success'});
            return result.created;
        } catch (error) {
            void addToast(text('toast_error'), {type: 'danger'});
            throw error;
        } finally {
            setBusy(false);
        }
    };

    /**
     * Where a dashboard, or every dashboard of the list the person may change, is downloaded.
     *
     * @param row The dashboard, or nothing for the whole list.
     * @returns The address.
     */
    const exportUrl = (row?: DashboardRow): string =>
        urls.export ? `${urls.export}&${row ? `id=${row.id}` : `scope=${scope}`}` : '';
    const {exportable} = page;

    const actions = {
        exportUrl: (row: DashboardRow) => (row.canEdit && !row.standard ? exportUrl(row) : ''),
        toggle: (row: DashboardRow) =>
            run(setEnabled(row.id, !row.enabled), text(row.enabled ? 'toast_disabled' : 'toast_enabled')),
        move: (row: DashboardRow, places: number) => run(moveDashboard(row.id, places)),
        drag: (row: DashboardRow, event: ReactPointerEvent<HTMLButtonElement>) => drag(row, event),
        duplicate: (row: DashboardRow) => run(duplicateDashboard(row.id), text('toast_duplicated')),
        remove: (row: DashboardRow) => {
            setNotify(true);
            setRemoving(row);
        },
        confirmExport: (row: DashboardRow) => setExporting(exportUrl(row)),
        audience: (row: DashboardRow, button: HTMLElement) => void showModalForm({
            formClass: 'local_multidash\\form\\audience_form',
            args: {id: row.id},
            // The name is the text people typed, and the title of a dialog of Moodle is HTML, so it is escaped.
            title: text('audience_title', escape(row.name)),
            returnFocus: button,
        }, () => void run(Promise.resolve(undefined), text('toast_saved'))),
    };

    return <ErrorBoundary strings={props.strings}>
        <div className="lmd d-grid gap-3" data-region="dashboards" data-scope={scope}>
            <ListHeader scope={scope} urls={urls} exportUrl={exportable ? exportUrl() : ''} canImport={props.canImport}
                importButton={importButton} busy={busy} onImport={chooseFile}
                onExport={page.exportPeople ? () => setExporting(exportUrl()) : undefined} text={text} />

            <div className="d-grid gap-3" data-region="list">
                <ListFilters scope={scope} filters={FILTERS[scope]} status={list.state.status} counts={page.counts} search={typed}
                    narrowed={narrowed} onSearch={search} onFilter={(filter) => list.set({status: filter})} onReset={reset}
                    text={text} />
                <div className="card">
                    <TableBox busy={busy} empty={server !== null && page.total === 0 && <Empty
                        icon={narrowed ? 'a/search' : 'i/dashboard'}
                        message={text(narrowed ? 'no_dashboards_filtered' : `no_dashboards_${scope}`)}
                        action={narrowed ? text('filters_reset') : undefined}
                        onAction={narrowed ? reset : undefined}
                        text={text}
                    />}>
                        <DashboardTable
                            rows={shown}
                            scope={scope}
                            sortable={!narrowed && scope !== 'all'}
                            dragging={dragging}
                            busy={busy}
                            actions={actions}
                            caption={text(`list_caption_${scope}`)}
                            text={text}
                        />
                    </TableBox>
                    <Pager page={page.page} perpage={list.state.perpage} total={page.total} options={perPageOptions} disabled={busy}
                        text={text}
                        onChange={(changes) => list.set({...changes, page: changes.page ?? 0})} />
                </div>
            </div>

            {upload && <ImportReview upload={upload} scope={scope} onImport={runImport} onAgain={chooseFile}
                onClose={() => {
                    setUpload(null);
                    importButton.current?.focus();
                }} text={text} />}

            {removing && <Dialog title={text('delete_title')} icon="i/risk_xss" tone="danger" onClose={() => setRemoving(null)}
                text={text} footer={<>
                    <button type="button" className="btn btn-secondary" onClick={() => setRemoving(null)}>
                        {text('core_cancel')}
                    </button>
                    <button type="button" className="btn btn-danger" data-action="confirm-delete" onClick={() => {
                        const row = removing;
                        setRemoving(null);
                        const deletion = deleteDashboard(row.id, scope, row.notifiable && notify).then((answer) => {
                            if (answer.noticeFailed) {
                                void addToast(text('toast_notice_failed'), {type: 'warning'});
                            }
                            return answer;
                        });
                        void run(deletion, text('toast_deleted'));
                    }}>{text('core_delete')}</button>
                </>}>
                <p className="mb-0">{removing.others
                    ? text('delete_confirm_other', {owner: removing.owner, name: removing.name})
                    : text(removing.site ? 'delete_confirm' : 'delete_confirm_own', removing.name)}</p>
                {removing.notifiable && <div className="form-check form-switch mb-0 mt-3">
                    <input className="form-check-input" type="checkbox" role="switch" id={notifyId}
                        aria-describedby={`${notifyId}-help`} checked={notify}
                        onChange={(event) => setNotify(event.target.checked)} />
                    <label className="form-check-label" htmlFor={notifyId}>{text('delete_notify', removing.owner)}</label>
                    <div className="small text-muted" id={`${notifyId}-help`}>{text('delete_notify_help')}</div>
                </div>}
            </Dialog>}

            {exporting && <Dialog title={text('export_people_title')} icon="i/export" tone="info"
                onClose={() => setExporting('')} text={text} footer={<>
                    <button type="button" className="btn btn-secondary" onClick={() => setExporting('')}>
                        {text('core_cancel')}
                    </button>
                    <button type="button" className="btn btn-primary" data-action="confirm-export" onClick={() => {
                        setExporting('');
                        window.location.assign(`${exporting}&confirm=1`);
                    }}>{text('export_people_continue')}</button>
                </>}>
                <p className="mb-0">{text('export_people_confirm')}</p>
            </Dialog>}
        </div>
    </ErrorBoundary>;
};

export default Dashboards;
