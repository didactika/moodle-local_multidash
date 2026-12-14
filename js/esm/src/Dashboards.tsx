/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A list of dashboards: the head of the page with its actions, and the list with its search, a chip for each part of the list
 * with how many dashboards it holds, which shows only them when it is chosen, its pager and the actions of each row. The same
 * page lists the dashboards of the site, for whoever
 * manages them, the dashboards a person made for themselves, and every dashboard of the site and of its people, for whoever
 * looks after them all. Everything is filtered and paged here; a change is asked of the server, which answers with the list as
 * it is now.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useMemo, useRef, useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {createRoot} from 'react-dom/client';
import ErrorBoundary from './components/common/ErrorBoundary';
import DashboardTable from './components/dashboards/DashboardTable';
import ImportReview, {Steps} from './components/dashboards/ImportReview';
import {Dialog, Empty, Icon, Pager, SearchBox, TableBox} from './components/common/ui';
import {createText, escape} from './engine/text';
import {startDrag} from './engine/dragsort';
import {showModalForm} from './engine/modalform';
import {addToast} from './engine/toast';
import {tooltip} from './engine/tooltip';
import {useListState} from './hooks/useListState';
import {FILTERS, matches, paginate} from './lib/listing';
import {toRows} from './lib/rows';
import {
    deleteDashboard, duplicateDashboard, getDashboards, getPage, importDashboards, moveDashboard, setEnabled,
} from './services/api';
import type {DashboardRow, DashboardsProps, ImportUpload, ServerPage} from './types';

/** How long a list the server searches waits for the typing to stop before it asks, in milliseconds. */
const SEARCH_DELAY = 300;

/**
 * The filters a row answers to: its status and whether it belongs to the site or to a person.
 *
 * @param row The row.
 * @returns The filters.
 */
const tagsOf = (row: DashboardRow): string[] => [row.enabled ? 'enabled' : 'disabled', row.site ? 'site' : 'own'];

const Dashboards = (props: DashboardsProps) => {
    const {scope, urls, perPageOptions} = props;
    const text = useMemo(() => createText(props.strings), [props.strings]);
    const list = useListState(perPageOptions[0], perPageOptions);
    const [rows, setRows] = useState<DashboardRow[]>(() => toRows(props.rows));
    const [busy, setBusy] = useState(false);
    const [removing, setRemoving] = useState<DashboardRow | null>(null);
    const [order, setOrder] = useState<number[] | null>(null);
    const [dragging, setDragging] = useState<number | null>(null);
    const [upload, setUpload] = useState<ImportUpload | null>(null);
    const importButton = useRef<HTMLButtonElement>(null);
    const dragOrder = useRef<number[]>([]);
    const filters = FILTERS[scope];
    // A list the server pages (every dashboard) holds only the page on screen, with how many rows match and how many match each
    // filter; any other list holds every row and works them out itself.
    const paged = props.paged;
    const [server, setServer] = useState<ServerPage | null>(null);
    const [reload, setReload] = useState(0);
    // What the search field holds, which a list the server pages asks for once the typing stops.
    const [typed, setTyped] = useState(list.state.query);
    const searchTimer = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (!paged) {
            return undefined;
        }
        let current = true;
        setBusy(true);
        const {query, status, page: at, perpage} = list.state;
        void getPage(scope, {search: query, filter: status, page: at, perpage})
            .then((result) => current && setServer(result))
            .catch(() => current && void addToast(text('toast_error'), {type: 'danger'}))
            .finally(() => current && setBusy(false));
        return () => {
            current = false;
        };
    }, [paged, list.state.query, list.state.status, list.state.page, list.state.perpage, reload]);

    useEffect(() => () => window.clearTimeout(searchTimer.current), []);

    const found = useMemo(
        () => (paged ? [] : rows.filter((row) => matches({
            texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
            tags: tagsOf(row),
        }, list.state))),
        [paged, rows, list.state.query, list.state.status]
    );
    const page = paged
        ? {rows: server?.rows ?? [], page: server?.page ?? 0, pages: 1, total: server?.total ?? 0}
        : paginate(found, list.state.page, list.state.perpage);
    // While a dashboard is dragged, and until the server answers, the rows of the page are in the order it was left in.
    const shown = order ? order.map((id) => page.rows.find((row) => row.id === id)).filter((row) => row !== undefined) : page.rows;
    const narrowed = list.state.query !== '' || list.state.status !== '';

    /**
     * Follow what is typed in the search: at once in a list held here, once the typing stops in one the server pages.
     *
     * @param value What the field holds.
     */
    const search = (value: string): void => {
        setTyped(value);
        window.clearTimeout(searchTimer.current);
        if (paged) {
            searchTimer.current = window.setTimeout(() => list.set({query: value.trim()}), SEARCH_DELAY);
        } else {
            list.set({query: value});
        }
    };

    /**
     * Clear the search and the filters.
     */
    const reset = (): void => {
        window.clearTimeout(searchTimer.current);
        setTyped('');
        list.reset();
    };

    /**
     * Ask the server for a change and draw the list it answers with; a list the server pages asks for its page again.
     *
     * @param change The change, which resolves to the rows of the list.
     * @param done The text that says it was done, when it is worth saying.
     */
    const run = async(change: Promise<DashboardRow[]>, done?: string): Promise<void> => {
        setBusy(true);
        try {
            const changed = await change;
            if (paged) {
                setReload((value) => value + 1);
            } else {
                setRows(changed);
            }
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
            const result = await importDashboards(scope, upload.draftid, include, replacements, enable);
            setRows(result.rows);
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
    const exportable = rows.some((row) => row.canEdit && !row.standard);

    const actions = {
        exportUrl: (row: DashboardRow) => (row.canEdit && !row.standard ? exportUrl(row) : ''),
        toggle: (row: DashboardRow) => run(setEnabled(row.id, !row.enabled), text(row.enabled ? 'toast_disabled' : 'toast_enabled')),
        move: (row: DashboardRow, places: number) => run(moveDashboard(row.id, places)),
        drag: (row: DashboardRow, event: ReactPointerEvent<HTMLButtonElement>) => drag(row, event),
        duplicate: (row: DashboardRow) => run(duplicateDashboard(row.id), text('toast_duplicated')),
        remove: (row: DashboardRow) => setRemoving(row),
        audience: (row: DashboardRow, button: HTMLElement) => void showModalForm({
            formClass: 'local_multidash\\form\\audience_form',
            args: {id: row.id},
            // The name is the text people typed, and the title of a dialog of Moodle is HTML, so it is escaped.
            title: text('audience_title', escape(row.name)),
            returnFocus: button,
        }, () => void run(paged ? Promise.resolve(rows) : getDashboards(scope), text('toast_saved'))),
    };

    /**
     * How many rows of the whole list answer to a filter, searched as the list is now.
     *
     * @param filter The filter, or an empty text for every row.
     * @returns How many.
     */
    const count = (filter: string): number => (paged ? server?.counts[filter] ?? 0 : rows.filter((row) => matches({
        texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
        tags: tagsOf(row),
    }, {...list.state, status: filter})).length);

    return <ErrorBoundary strings={props.strings}>
        <div className="lmd d-grid gap-3" data-region="dashboards" data-scope={scope}>
            <header data-region="page-header" className="d-flex flex-column gap-3 pb-3 border-bottom">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3">
                        <span className="icon-box p-3">
                            <Icon name={scope === 'all' ? 'i/report' : 'i/dashboard'} text={text} />
                        </span>
                        <p className="text-muted mb-0">{text(`list_subtitle_${scope}`)}</p>
                    </div>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {urls.home && <a className="btn btn-outline-secondary" href={urls.home}>
                            <Icon name="i/dashboard" text={text} /> {text('back_to_dashboard')}
                        </a>}
                        {props.canImport && <button type="button" className="btn btn-outline-secondary" data-action="import"
                            ref={importButton} disabled={busy} onClick={chooseFile}>
                            <span className="text-success"><Icon name="i/import" text={text} /></span> {text('action_import')}
                        </button>}
                        {exportable && urls.export && <a className="btn btn-outline-secondary" data-action="export" href={exportUrl()}>
                            <span className="text-info"><Icon name="i/export" text={text} /></span> {text('action_export_all')}
                        </a>}
                        {urls.create && <a className="btn btn-primary" href={urls.create}>
                            <Icon name="t/add" text={text} /> {text('new_dashboard')}
                        </a>}
                    </div>
                </div>
            </header>

            <div className="d-grid gap-3" data-region="list">
                <div className="d-flex align-items-center justify-content-between gap-3" data-region="filters">
                    <div className="d-flex align-items-center gap-2 flex-grow-1">
                        <SearchBox value={typed} onChange={search} label={text(`filter_name_${scope}`)} text={text} />
                    </div>
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                        {filters.length > 0 && <div className="d-flex flex-wrap align-items-center gap-2" role="group"
                            aria-label={text(`filter_label_${scope}`)} data-region="chips">
                            {['', ...filters].map((filter) => {
                                const pressed = list.state.status === filter;
                                return <button key={filter || 'all'} type="button"
                                    className={`btn btn-sm btn-outline-secondary rounded-pill${pressed ? ' active' : ''}`}
                                    aria-pressed={pressed} data-filter={filter || 'all'} onClick={() => list.set({status: filter})}>
                                    {filter ? text(`filter_${filter}`) : text('core_all')}{' '}
                                    <span className="badge rounded-pill text-bg-primary" data-region="chip-count">
                                        {count(filter)}
                                    </span>
                                </button>;
                            })}
                        </div>}
                        <button type="button" className={`btn btn-link btn-icon${narrowed ? ' text-primary' : ''}`}
                            data-action="clearfilters" disabled={!narrowed} ref={tooltip} aria-label={text('filters_reset')}
                            onClick={reset}>
                            <Icon name="i/reload" text={text} />
                        </button>
                    </div>
                </div>
                <div className="card">
                    <TableBox busy={busy} empty={(!paged || server !== null) && page.total === 0 && <Empty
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
                    <button type="button" className="btn btn-secondary" onClick={() => setRemoving(null)}>{text('core_cancel')}</button>
                    <button type="button" className="btn btn-danger" data-action="confirm-delete" onClick={() => {
                        const row = removing;
                        setRemoving(null);
                        void run(deleteDashboard(row.id, scope), text('toast_deleted'));
                    }}>{text('core_delete')}</button>
                </>}>
                <p className="mb-0">{text(removing.site ? 'delete_confirm' : 'delete_confirm_own', removing.name)}</p>
            </Dialog>}
        </div>
    </ErrorBoundary>;
};

export default Dashboards;
