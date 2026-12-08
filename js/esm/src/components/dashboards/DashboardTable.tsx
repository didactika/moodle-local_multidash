/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list: the name with what it is for, whose it is in the list of every dashboard, its layout,
 * its blocks, who sees it and its status, and at the end the icon buttons of the row, each in the colour of what it does (edit
 * in the primary colour, preview in blue, who sees it in green, delete in red), with a menu for the rest. An action the row
 * cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useRef} from 'react';
import {Icon, Menu, useStableColumns} from '../common/ui';
import type {DashboardRow, Scope, Text} from '../../types';
import Audience from './Audience';
import {tooltip} from '../../engine/tooltip';

/** What a row can be asked to do. */
export interface RowActions {
    toggle: (row: DashboardRow) => void;
    move: (row: DashboardRow, direction: -1 | 1) => void;
    duplicate: (row: DashboardRow) => void;
    remove: (row: DashboardRow) => void;
}

/** The place an action leaves when the row cannot take it, so the buttons of every row line up. */
const Gap = () => <span className="btn btn-icon btn-sm invisible" aria-hidden="true" />;

/**
 * An icon button of a row that goes to another page, or its empty place.
 *
 * @param props The address, the icon, its colour, the label and the name of the row.
 * @returns The link or its place.
 */
const RowLink = ({url, icon, tone, label, name, text}: {
    url: string;
    icon: string;
    tone: string;
    label: string;
    name: string;
    text: Text;
}) => (url
    ? <a className={`btn btn-link btn-icon btn-sm text-${tone}`} href={url} ref={tooltip} aria-label={`${label}: ${name}`}
        data-action={icon}><Icon name={icon} text={text} /></a>
    : <Gap />);

/**
 * An icon button of a row that changes the list, or its empty place.
 *
 * @param props Whether the action can be taken, its icon, its colour, its label, the name of the row and what to do.
 * @returns The button or its place.
 */
const RowButton = ({shown, icon, tone = '', label, name, busy, onClick, text}: {
    shown: boolean;
    icon: string;
    tone?: string;
    label: string;
    name: string;
    busy: boolean;
    onClick: () => void;
    text: Text;
}) => (shown
    ? <button type="button" className={`btn btn-link btn-icon btn-sm${tone ? ` text-${tone}` : ''}`} disabled={busy} ref={tooltip} aria-label={`${label}: ${name}`}
        onClick={onClick}><Icon name={icon} text={text} /></button>
    : <Gap />);

/**
 * The table of the dashboards of a page.
 *
 * @param props The rows, which list they are in, whether they can be put in another order now, whether a change is on its way,
 * what a row can be asked to do and the texts.
 * @returns The table.
 */
const DashboardTable = ({rows, scope, first, last, sortable, busy, actions, caption, text}: {
    rows: DashboardRow[];
    scope: Scope;
    /** Id of the first dashboard of the whole list, which cannot go up. */
    first: number;
    /** Id of the last dashboard of the whole list, which cannot go down. */
    last: number;
    sortable: boolean;
    busy: boolean;
    actions: RowActions;
    caption: string;
    text: Text;
}) => {
    const table = useRef<HTMLTableElement>(null);
    useStableColumns(table, rows.length > 0);
    const all = scope === 'all';
    const own = scope === 'own';

    return <table ref={table} className="table table-hover">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
            <tr>
                <th scope="col">{text('core_name')}</th>
                {all && <th scope="col">{text('col_owner')}</th>}
                <th scope="col" className="d-none d-xl-table-cell">{text('col_layout')}</th>
                <th scope="col" className="d-none d-xl-table-cell text-end">{text('col_blocks')}</th>
                {!own && <th scope="col">{text('col_audience')}</th>}
                {!own && <th scope="col">{text('core_status')}</th>}
                {all && <th scope="col" className="d-none d-xl-table-cell">{text('col_modified')}</th>}
                <th scope="col" className="table-actions"><span className="visually-hidden">{text('core_actions')}</span></th>
            </tr>
        </thead>
        <tbody>
            {rows.map((row) => <tr key={row.id} data-id={row.id}>
                <th scope="row" className="text-start">
                    <span className="d-flex align-items-center gap-3">
                        <span className={`icon-box p-1 text-${row.site ? 'info' : 'success'}`}>
                            <Icon name={row.site ? 'i/dashboard' : 'i/user'} text={text} />
                        </span>
                        <span className="d-flex flex-column align-items-start" data-region="row-name">
                            <span className="d-flex align-items-center gap-2 mw-100">
                                <a href={row.viewUrl} className="fw-bold text-truncate">{row.name}</a>
                                {row.standard && <span className="badge badge-soft rounded-pill text-bg-info">{text('badge_standard')}</span>}
                            </span>
                            {row.description !== '' && <span className="small text-muted fw-normal text-truncate mw-100">{row.description}</span>}
                        </span>
                    </span>
                </th>
                {all && <td>{row.site
                    ? <span className="badge badge-soft rounded-pill text-bg-primary">{text('owner_site')}</span>
                    : <span className="d-inline-flex align-items-center gap-2 text-nowrap">
                        <span data-region="avatar" aria-hidden="true">{row.owner.trim().charAt(0).toUpperCase()}</span>{row.owner}
                    </span>}</td>}
                <td className="d-none d-xl-table-cell small">{row.layoutLabel}</td>
                <td className="d-none d-xl-table-cell text-end">{row.blocks}</td>
                {!own && <td>{row.site ? <Audience row={row} text={text} /> : <span className="small text-muted">
                    {text('audience_owner_only')}</span>}</td>}
                {!own && <td>
                    <span className={`badge badge-soft rounded-pill text-bg-${row.enabled ? 'success' : 'secondary'}`}>
                        {text(row.enabled ? 'status_enabled' : 'status_disabled')}
                    </span>
                </td>}
                {all && <td className="d-none d-xl-table-cell text-nowrap">{row.modified}</td>}
                <td className="table-actions">
                    <RowLink url={row.canEdit ? row.editUrl : ''} icon="t/edit" tone="primary" label={text('action_edit')}
                        name={row.name} text={text} />
                    <RowLink url={row.viewUrl} icon="t/preview" tone="info" label={text('action_preview')} name={row.name}
                        text={text} />
                    {!own && <RowLink url={row.site && row.canAssign ? row.audienceUrl : ''} icon="i/users" tone="success"
                        label={text('action_audience')} name={row.name} text={text} />}
                    {!all && <RowButton shown={sortable && row.id !== first} icon="t/up" label={text('action_moveup')}
                        name={row.name} busy={busy} onClick={() => actions.move(row, -1)} text={text} />}
                    {!all && <RowButton shown={sortable && row.id !== last} icon="t/down" label={text('action_movedown')}
                        name={row.name} busy={busy} onClick={() => actions.move(row, 1)} text={text} />}
                    {all
                        ? <RowButton shown={row.canDelete} icon="t/delete" tone="danger" label={text('action_delete')} name={row.name} busy={busy}
                            onClick={() => actions.remove(row)} text={text} />
                        : <Menu button={<Icon name="i/moremenu" text={text} />} label={`${text('row_more')}: ${row.name}`}
                            place="end" icon>
                            {(close) => <>
                                {row.canToggle && <button type="button" className="dropdown-item" disabled={busy}
                                    onClick={() => {
                                        close();
                                        actions.toggle(row);
                                    }}>
                                    <Icon name={row.enabled ? 't/hide' : 't/show'} text={text} />{' '}
                                    {text(row.enabled ? 'action_disable' : 'action_enable')}
                                </button>}
                                {row.canDuplicate && <button type="button" className="dropdown-item" disabled={busy} onClick={() => {
                                    close();
                                    actions.duplicate(row);
                                }}>
                                    <Icon name="t/copy" text={text} /> {text('action_duplicate')}
                                </button>}
                                {row.canDelete && <>
                                    <hr className="dropdown-divider" />
                                    <button type="button" className="dropdown-item text-danger" disabled={busy} onClick={() => {
                                        close();
                                        actions.remove(row);
                                    }}>
                                        <Icon name="t/delete" text={text} /> {text('action_delete')}
                                    </button>
                                </>}
                            </>}
                        </Menu>}
                </td>
            </tr>)}
        </tbody>
    </table>;
};

export default DashboardTable;
