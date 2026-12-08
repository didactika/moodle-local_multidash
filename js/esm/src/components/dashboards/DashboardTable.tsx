/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list, in the order people get them: the name with what it is for, its arrangement, its
 * blocks, who gets it and its status when it is a dashboard of the site and, at the end, the icon buttons of the row with a menu
 * for the rest. An action the row cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useRef} from 'react';
import {Icon, Menu, useStableColumns} from '../../ds/ui';
import type {DashboardRow, Text} from '../../types';
import Audience from './Audience';

/** What a row can be asked to do. */
export interface RowActions {
    toggle: (row: DashboardRow) => void;
    move: (row: DashboardRow, direction: -1 | 1) => void;
    duplicate: (row: DashboardRow) => void;
    remove: (row: DashboardRow) => void;
}

/**
 * An icon button of a row, or its empty place when the row cannot take the action.
 *
 * @param props Whether the action can be taken, its icon, its label, the name of the row and what to do.
 * @returns The button or its place.
 */
const RowButton = ({shown, icon, label, name, busy, onClick, text}: {
    shown: boolean;
    icon: string;
    label: string;
    name: string;
    busy: boolean;
    onClick: () => void;
    text: Text;
}) => (shown
    ? <button type="button" className="btn btn-link btn-icon btn-sm" disabled={busy} title={label} aria-label={`${label}: ${name}`}
        onClick={onClick}><Icon name={icon} text={text} /></button>
    : <span className="btn btn-icon btn-sm invisible" aria-hidden="true" />);

/**
 * The table of the dashboards of a page.
 *
 * @param props The rows, whether they are the dashboards of the site, whether they can be put in another order now, whether a
 * change is on its way, what a row can be asked to do and the texts.
 * @returns The table.
 */
const DashboardTable = ({rows, site, first, last, sortable, busy, actions, caption, text}: {
    rows: DashboardRow[];
    site: boolean;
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

    return <table ref={table} className="table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
            <tr>
                <th scope="col">{text('core_name')}</th>
                <th scope="col" className="d-none d-lg-table-cell">{text('col_layout')}</th>
                <th scope="col" className="d-none d-md-table-cell">{text('col_blocks')}</th>
                {site && <th scope="col">{text('col_audience')}</th>}
                {site && <th scope="col">{text('core_status')}</th>}
                <th scope="col" className="text-end text-nowrap" data-column="actions">
                    <span className="visually-hidden">{text('core_actions')}</span>
                </th>
            </tr>
        </thead>
        <tbody>
            {rows.map((row) => <tr key={row.id} data-id={row.id}>
                <td>
                    <span className="d-flex flex-column">
                        <a href={row.viewUrl} className="fw-bold">{row.name}</a>
                        {row.description !== '' && <small className="text-muted">{row.description}</small>}
                    </span>
                </td>
                <td className="d-none d-lg-table-cell">{row.layoutLabel}</td>
                <td className="d-none d-md-table-cell">{row.blocks}</td>
                {site && <td><Audience row={row} text={text} /></td>}
                {site && <td>
                    <span className={`badge rounded-pill text-bg-${row.enabled ? 'success' : 'secondary'}`}>
                        {text(row.enabled ? 'status_enabled' : 'status_disabled')}
                    </span>
                </td>}
                <td className="text-end text-nowrap" data-column="actions">
                    <a className="btn btn-link btn-icon btn-sm" href={row.editUrl} title={text('action_edit')}
                        aria-label={`${text('action_edit')}: ${row.name}`}><Icon name="t/edit" text={text} /></a>
                    <RowButton shown={sortable && row.id !== first} icon="t/up" label={text('action_moveup')} name={row.name}
                        busy={busy} onClick={() => actions.move(row, -1)} text={text} />
                    <RowButton shown={sortable && row.id !== last} icon="t/down" label={text('action_movedown')} name={row.name}
                        busy={busy} onClick={() => actions.move(row, 1)} text={text} />
                    <Menu button={<Icon name="i/moremenu" text={text} />} label={`${text('row_more')}: ${row.name}`} place="end" icon>
                        {(close) => <>
                            {site && <button type="button" className="dropdown-item" disabled={busy} onClick={() => {
                                close();
                                actions.toggle(row);
                            }}>
                                <Icon name={row.enabled ? 't/hide' : 't/show'} text={text} />{' '}
                                {text(row.enabled ? 'action_disable' : 'action_enable')}
                            </button>}
                            <button type="button" className="dropdown-item" disabled={busy} onClick={() => {
                                close();
                                actions.duplicate(row);
                            }}>
                                <Icon name="t/copy" text={text} /> {text('action_duplicate')}
                            </button>
                            <hr className="dropdown-divider" />
                            <button type="button" className="dropdown-item text-danger" disabled={busy} onClick={() => {
                                close();
                                actions.remove(row);
                            }}>
                                <Icon name="t/delete" text={text} /> {text('action_delete')}
                            </button>
                        </>}
                    </Menu>
                </td>
            </tr>)}
        </tbody>
    </table>;
};

export default DashboardTable;
