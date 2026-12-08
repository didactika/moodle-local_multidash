/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The list of dashboards, drawn with the Didactika design system: the head of the page with its action, and the list with its
 * search, its filter, its pager and the actions of each row. The same page lists the dashboards of the site, for whoever manages
 * them, and the dashboards a person made for themselves. Everything is filtered and paged here; a change is asked of the server,
 * which answers with the list as it is now.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useMemo, useState} from 'react';
import ErrorBoundary from './components/common/ErrorBoundary';
import DashboardTable from './components/dashboards/DashboardTable';
import {Dialog, Empty, Icon, Pager, SearchBox, SelectMenu, TableBox} from './ds/ui';
import {createText} from './engine/text';
import {addToast} from './engine/toast';
import {useListState} from './hooks/useListState';
import {matches, paginate, STATUSES} from './lib/listing';
import {toRows} from './lib/rows';
import {deleteDashboard, duplicateDashboard, moveDashboard, setEnabled} from './services/api';
import type {DashboardRow, DashboardsProps} from './types';

const Dashboards = (props: DashboardsProps) => {
    const {scope, urls, perPageOptions} = props;
    const site = scope === 'site';
    const text = useMemo(() => createText(props.strings), [props.strings]);
    const list = useListState(perPageOptions[0], perPageOptions);
    const [rows, setRows] = useState<DashboardRow[]>(() => toRows(props.rows));
    const [busy, setBusy] = useState(false);
    const [removing, setRemoving] = useState<DashboardRow | null>(null);

    const found = useMemo(
        () => rows.filter((row) => matches({
            texts: [row.name, row.description, row.layoutLabel, ...row.audience.map((item) => item.label)],
            status: row.enabled ? 'enabled' : 'disabled',
        }, list.state)),
        [rows, list.state.query, list.state.status]
    );
    const page = paginate(found, list.state.page, list.state.perpage);
    const narrowed = list.state.query !== '' || list.state.status !== '';

    /**
     * Ask the server for a change and draw the list it answers with.
     *
     * @param change The change, which resolves to the rows of the list.
     * @param done The text that says it was done, when it is worth saying.
     */
    const run = async(change: Promise<DashboardRow[]>, done?: string): Promise<void> => {
        setBusy(true);
        try {
            setRows(await change);
            if (done) {
                void addToast(done, {type: 'success'});
            }
        } catch {
            void addToast(text('toast_error'), {type: 'danger'});
        } finally {
            setBusy(false);
        }
    };

    const actions = {
        toggle: (row: DashboardRow) => run(setEnabled(row.id, !row.enabled), text(row.enabled ? 'toast_disabled' : 'toast_enabled')),
        move: (row: DashboardRow, direction: -1 | 1) => run(moveDashboard(row.id, direction)),
        duplicate: (row: DashboardRow) => run(duplicateDashboard(row.id), text('toast_duplicated')),
        remove: (row: DashboardRow) => setRemoving(row),
    };

    const resetButton = <button type="button" className="btn btn-link btn-icon" disabled={!narrowed} title={text('filters_reset')}
        aria-label={text('filters_reset')} onClick={list.reset}>
        <Icon name="i/reload" text={text} />
    </button>;

    return <ErrorBoundary strings={props.strings}>
        <div className="lmd d-grid gap-3" data-region="dashboards" data-scope={scope}>
            <header className="d-grid gap-3 pb-3 border-bottom">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3">
                        <span className="icon-box"><Icon name="i/dashboard" text={text} /></span>
                        <p className="text-muted mb-0">{text(`list_subtitle_${scope}`)}</p>
                    </div>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        {!site && <a className="btn btn-outline-secondary" href={urls.home}>
                            <Icon name="i/dashboard" text={text} /> {text('back_to_dashboard')}
                        </a>}
                        <a className="btn btn-primary" href={urls.create}>
                            <Icon name="t/add" text={text} /> {text('new_dashboard')}
                        </a>
                    </div>
                </div>
            </header>

            <div className="card">
                <div className="d-flex align-items-center justify-content-between gap-3 px-3 py-2 border-bottom" data-region="filters">
                    <div className="d-flex align-items-center gap-2 flex-grow-1">
                        <SearchBox value={list.state.query} onChange={(query) => list.set({query})} label={text('filter_name')} text={text} />
                        {site && <SelectMenu
                            label={text('filter_status')}
                            value={list.state.status}
                            base=""
                            options={[
                                {value: '', label: text('filter_status')},
                                ...STATUSES.map((status) => ({value: status, label: text(`status_${status}`)})),
                            ]}
                            text={text}
                            onChange={(status) => list.set({status})}
                        />}
                    </div>
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                        {resetButton}
                    </div>
                </div>
                <TableBox busy={busy} empty={page.total === 0 && <Empty
                    icon={narrowed ? 'a/search' : 'i/dashboard'}
                    message={text(narrowed ? 'no_dashboards_filtered' : `no_dashboards_${scope}`)}
                    action={narrowed ? text('filters_reset') : undefined}
                    onAction={narrowed ? list.reset : undefined}
                    text={text}
                />}>
                    <DashboardTable
                        rows={page.rows}
                        site={site}
                        first={rows[0]?.id ?? 0}
                        last={rows[rows.length - 1]?.id ?? 0}
                        sortable={!narrowed}
                        busy={busy}
                        actions={actions}
                        caption={text(`list_caption_${scope}`)}
                        text={text}
                    />
                </TableBox>
                <Pager page={page.page} perpage={list.state.perpage} total={page.total} disabled={busy} text={text}
                    onChange={(changes) => list.set({...changes, page: changes.page ?? 0})} />
            </div>

            {removing && <Dialog title={text('delete_title')} onClose={() => setRemoving(null)} text={text} footer={<>
                <button type="button" className="btn btn-secondary" onClick={() => setRemoving(null)}>{text('core_cancel')}</button>
                <button type="button" className="btn btn-danger" data-action="confirm-delete" onClick={() => {
                    const row = removing;
                    setRemoving(null);
                    void run(deleteDashboard(row.id), text('toast_deleted'));
                }}>{text('core_delete')}</button>
            </>}>
                <p className="mb-0">{text(site ? 'delete_confirm' : 'delete_confirm_own', removing.name)}</p>
            </Dialog>}
        </div>
    </ErrorBoundary>;
};

export default Dashboards;
