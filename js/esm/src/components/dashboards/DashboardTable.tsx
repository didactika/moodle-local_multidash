/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list: in the lists that have an order, a handle to drag each dashboard to its place; the
 * name with what it is for, whose it is in the list of every dashboard, its layout,
 * its blocks, who sees it and its status, and at the end the icon buttons of the row, each in the colour of what it does (edit
 * in the primary colour, preview in blue, who sees it in green, delete in red), with a menu for the rest. An action the row
 * cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useRef} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {Icon, Menu, useStableColumns} from '../common/ui';
import type {DashboardRow, Scope, Text} from '../../types';
import Audience from './Audience';
import {stepOf} from '../../engine/dragsort';
import {tooltip} from '../../engine/tooltip';

/** What a row can be asked to do. */
export interface RowActions {
    toggle: (row: DashboardRow) => void;
    move: (row: DashboardRow, places: number) => void;
    drag: (row: DashboardRow, event: ReactPointerEvent<HTMLButtonElement>) => void;
    duplicate: (row: DashboardRow) => void;
    remove: (row: DashboardRow) => void;
    audience: (row: DashboardRow, button: HTMLElement) => void;
    /** Where the dashboard is downloaded as a file, or nothing when the person may not. */
    exportUrl: (row: DashboardRow) => string;
    /** Ask before the download of a dashboard whose file holds data of people. */
    confirmExport: (row: DashboardRow) => void;
}

/**
 * Whose a dashboard is: the site, or the person who made it, with the first letter of their name in an avatar.
 *
 * @param props The dashboard, whether it goes under its name, as on a phone, and the texts.
 * @returns The owner.
 */
const Owner = ({row, under, text}: {row: DashboardRow; under: boolean; text: Text}) => {
    if (row.site) {
        return <span className="badge badge-soft rounded-pill text-bg-primary">{text('owner_site')}</span>;
    }
    const avatar = <span data-region="avatar" aria-hidden="true">{row.owner.trim().charAt(0).toUpperCase()}</span>;
    return under
        ? <span className="d-inline-flex align-items-center gap-2 small fw-normal mw-100">
            {avatar}<span className="text-truncate">{row.owner}</span>
        </span>
        : <span className="d-inline-flex align-items-center gap-2 text-nowrap">{avatar}{row.owner}</span>;
};

/**
 * The classes of an icon button of a row: a tonal button, a soft tint of the colour of its role behind its icon.
 *
 * @param tone The colour of its role, such as primary or danger; secondary for a neutral one.
 * @returns The classes.
 */
const rowAction = (tone = ''): string => `btn btn-${tone || 'secondary'} btn-tonal btn-icon btn-sm`;

/**
 * An action the row cannot take, shown disabled in its place, so the buttons of every row line up and it is plain what cannot
 * be done.
 *
 * @param props The icon, its colour, its label, the name of the row and classes of its own.
 * @returns The button.
 */
const Disabled = ({icon, tone, label, name, text, className = ''}: {
    icon: string;
    tone: string;
    label: string;
    name: string;
    text: Text;
    className?: string;
}) => <button type="button" disabled aria-label={`${label}: ${name}`}
    className={`${rowAction(tone)}${className ? ` ${className}` : ''}`}>
    <Icon name={icon} text={text} />
</button>;

/**
 * An icon button of a row that goes to another page, or the same disabled when the row cannot take it.
 *
 * @param props The address, the icon, its colour, the label and the name of the row.
 * @returns The link or the disabled button.
 */
const RowLink = ({url, icon, tone, label, name, text, className = ''}: {
    url: string;
    /** Classes of its own, such as the sizes of window it is shown on. */
    className?: string;
    icon: string;
    tone: string;
    label: string;
    name: string;
    text: Text;
}) => (url
    ? <a className={`${rowAction(tone)}${className ? ` ${className}` : ''}`} href={url} ref={tooltip}
        aria-label={`${label}: ${name}`} data-action={icon}><Icon name={icon} text={text} /></a>
    : <Disabled icon={icon} tone={tone} label={label} name={name} text={text} className={className} />);

/**
 * An icon button of a row that changes the list, or the same disabled when the row cannot take it.
 *
 * @param props Whether the action can be taken, its icon, its colour, its label, the name of the row and what to do.
 * @returns The button, maybe disabled.
 */
const RowButton = ({shown, icon, tone = '', label, name, busy, onClick, text}: {
    shown: boolean;
    icon: string;
    tone?: string;
    label: string;
    name: string;
    busy: boolean;
    onClick: (button: HTMLElement) => void;
    text: Text;
}) => (shown
    ? <button type="button" className={rowAction(tone)} disabled={busy} ref={tooltip} aria-label={`${label}: ${name}`}
        onClick={(event) => onClick(event.currentTarget)}><Icon name={icon} text={text} /></button>
    : <Disabled icon={icon} tone={tone} label={label} name={name} text={text} />);

/**
 * The table of the dashboards of a page.
 *
 * @param props The rows, which list they are in, whether they can be put in another order now, whether a change is on its way,
 * what a row can be asked to do and the texts.
 * @returns The table.
 */
const DashboardTable = ({rows, scope, sortable, dragging, busy, actions, caption, text}: {
    rows: DashboardRow[];
    scope: Scope;
    /** Whether the list can be put in another order now: it is not searched or filtered. */
    sortable: boolean;
    /** Id of the dashboard being dragged. */
    dragging: number | null;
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
                {!all && <th scope="col" className="table-handle"><span className="visually-hidden">{text('col_order')}</span></th>}
                <th scope="col">{text('core_name')}</th>
                {all && <th scope="col" className="d-none d-lg-table-cell">{text('col_owner')}</th>}
                {!all && <th scope="col" className="d-none d-xl-table-cell">{text('col_layout')}</th>}
                <th scope="col" className="d-none d-xl-table-cell">{text('col_blocks')}</th>
                {!own && <th scope="col" className="d-none d-md-table-cell">{text('col_audience')}</th>}
                {!own && <th scope="col" className="d-none d-sm-table-cell">{text('core_status')}</th>}
                {all && <th scope="col" className="d-none d-xl-table-cell">{text('col_modified')}</th>}
                <th scope="col" className="table-actions"><span className="visually-hidden">{text('core_actions')}</span></th>
            </tr>
        </thead>
        <tbody>
            {rows.map((row, index) => <tr key={row.id} data-id={row.id} data-dragging={dragging === row.id ? '1' : undefined}>
                {!all && <td className="table-handle">
                    <button type="button" className="btn btn-link btn-icon btn-sm" data-region="row-handle" ref={tooltip}
                        aria-label={text('action_drag', row.name)} disabled={busy || !sortable || rows.length < 2}
                        onPointerDown={(event) => actions.drag(row, event)}
                        onKeyDown={(event) => {
                            const places = stepOf(event.key);
                            if (places !== 0) {
                                event.preventDefault();
                                if (index + places >= 0 && index + places < rows.length) {
                                    actions.move(row, places);
                                }
                            }
                        }}>
                        <Icon name="i/dragdrop" text={text} />
                    </button>
                </td>}
                <th scope="row" className="text-start">
                    <span className="d-flex flex-column align-items-start" data-region="row-name">
                        <span className="d-flex align-items-center mw-100">
                            <a href={row.viewUrl} className="fw-bold text-truncate">{row.name}</a>
                            {row.standard && <span className="badge badge-soft rounded-pill text-bg-info">
                                {text('badge_standard')}
                            </span>}
                        </span>
                        {row.description !== '' && <span className="small text-muted fw-normal text-truncate mw-100">
                            {row.description}
                        </span>}
                        {all && <span className="d-lg-none mt-1 mw-100"><Owner row={row} under text={text} /></span>}
                    </span>
                </th>
                {all && <td className="d-none d-lg-table-cell"><Owner row={row} under={false} text={text} /></td>}
                {!all && <td className="d-none d-xl-table-cell">{row.layoutLabel}</td>}
                <td className="d-none d-xl-table-cell">{row.blocks}</td>
                {!own && <td className="d-none d-md-table-cell">{row.site ? <Audience row={row} text={text} />
                    : <span className="badge badge-soft rounded-pill text-bg-secondary">
                        <Icon name="i/user" text={text} /> {text('audience_owner_only')}
                    </span>}</td>}
                {!own && <td className="d-none d-sm-table-cell">
                    <span className={`badge badge-soft rounded-pill text-bg-${row.enabled ? 'success' : 'secondary'}`}>
                        {text(row.enabled ? 'status_enabled' : 'status_disabled')}
                    </span>
                </td>}
                {all && <td className="d-none d-xl-table-cell text-nowrap">{row.modified}</td>}
                <td className="table-actions">
                    <RowLink url={row.canEdit ? row.editUrl : ''} icon="t/edit" tone="primary" label={text('action_edit')}
                        name={row.name} text={text} />
                    <RowLink url={row.viewUrl} icon="t/preview" tone="info" label={text('action_preview')} name={row.name}
                        className="d-none d-sm-inline-flex"
                        text={text} />
                    {!own && <RowButton shown={row.site && row.canAssign} icon="i/users" tone="success"
                        label={text('action_audience')} name={row.name} busy={busy}
                        onClick={(button) => actions.audience(row, button)} text={text} />}
                    {all
                        ? <RowButton shown={row.canDelete} icon="t/delete" tone="danger" label={text('action_delete')}
                            name={row.name} busy={busy}
                            onClick={() => actions.remove(row)} text={text} />
                        : <Menu button={<Icon name="i/moremenu" text={text} />} label={`${text('row_more')}: ${row.name}`}
                            place="end" icon buttonClass={rowAction()}>
                            {(close) => <>
                                {row.canToggle && <button type="button" className="dropdown-item" disabled={busy}
                                    onClick={() => {
                                        close();
                                        actions.toggle(row);
                                    }}>
                                    <span className={`icon-box p-1 text-${row.enabled ? 'secondary' : 'success'}`}>
                                        <Icon name={row.enabled ? 't/hide' : 't/show'} text={text} />
                                    </span>{' '}
                                    {text(row.enabled ? 'action_disable' : 'action_enable')}
                                </button>}
                                {row.canDuplicate && <button type="button" className="dropdown-item" disabled={busy}
                                    onClick={() => {
                                        close();
                                        actions.duplicate(row);
                                    }}>
                                    <span className="icon-box p-1 text-info"><Icon name="t/copy" text={text} /></span>{' '}
                                    {text('action_duplicate')}
                                </button>}
                                {actions.exportUrl(row) !== '' && <a className="dropdown-item" href={actions.exportUrl(row)}
                                    data-action="export-row" onClick={(event) => {
                                        close();
                                        if (row.people) {
                                            event.preventDefault();
                                            actions.confirmExport(row);
                                        }
                                    }}>
                                    <span className="icon-box p-1 text-primary"><Icon name="t/download" text={text} /></span>{' '}
                                    {text('action_export')}
                                </a>}
                                {row.canDelete && <>
                                    <hr className="dropdown-divider" />
                                    <button type="button" className="dropdown-item text-danger" disabled={busy} onClick={() => {
                                        close();
                                        actions.remove(row);
                                    }}>
                                        <span className="icon-box p-1 text-danger"><Icon name="t/delete" text={text} /></span>{' '}
                                        {text('action_delete')}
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
