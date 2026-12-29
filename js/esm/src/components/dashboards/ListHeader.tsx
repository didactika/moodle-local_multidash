/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The head of a list of dashboards: what the list is and its actions, each one shown only to whoever can use it.
 *
 * @module     local_multidash/components/dashboards/ListHeader
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import type {RefObject} from 'react';
import type {DashboardsProps, Scope, Text} from '../../types';
import {Icon} from '../common/ui';

/**
 * The head of a list.
 *
 * @param props The list, its addresses, where the whole list is downloaded (an empty text when it has nothing to download),
 * whether dashboards can be imported, the button of the import and what it does, whether a change is on its way and the texts.
 * @returns The head.
 */
const ListHeader = ({scope, urls, exportUrl, canImport, importButton, busy, onImport, onExport, text}: {
    scope: Scope;
    urls: DashboardsProps['urls'];
    exportUrl: string;
    canImport: boolean;
    importButton: RefObject<HTMLButtonElement | null>;
    busy: boolean;
    onImport: () => void;
    /** Ask before the download; without it the link downloads at once. */
    onExport?: () => void;
    text: Text;
}) => <header data-region="page-header" className="d-flex flex-column gap-3 pb-3 border-bottom">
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
            {canImport && <button type="button" className="btn btn-outline-secondary" data-action="import"
                ref={importButton} disabled={busy} onClick={onImport}>
                <span className="text-success"><Icon name="i/import" text={text} /></span> {text('action_import')}
            </button>}
            {exportUrl && <a className="btn btn-outline-secondary" data-action="export" href={exportUrl}
                onClick={onExport && ((event) => {
                    event.preventDefault();
                    // The link keeps the focus, so it has it back when the window closes.
                    event.currentTarget.focus();
                    onExport();
                })}>
                <span className="text-info"><Icon name="i/export" text={text} /></span> {text('action_export_all')}
            </a>}
            {urls.create && <a className="btn btn-primary" href={urls.create}>
                <Icon name="t/add" text={text} /> {text('new_dashboard')}
            </a>}
        </div>
    </div>
</header>;

export default ListHeader;
