/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The second and third steps of importing dashboards, in one dialog. The second step reviews the file: each dashboard with what
 * it holds, whether it is created and what will not come across as it was; the roles, cohorts and people of who can see them,
 * each matched with one of this site or, when the site does not have it, replaced by another or left out; and, for the dashboards
 * of the site, whether they are turned on at once. The third step says what was created.
 *
 * @module     local_multidash/components/dashboards/ImportReview
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useId, useMemo, useState} from 'react';
import {Dialog, Icon} from '../common/ui';
import type {ImportUpload, Scope, Text} from '../../types';

/** The steps of an import, as the dialog shows them. */
const STEPS = ['import_step_file', 'import_step_review', 'import_step_result'];

/**
 * Where the import is: the steps done, the one shown and the ones still to come, as the steps of the design system draw them.
 *
 * @param props The step shown, from 0, and the texts.
 * @returns The steps.
 */
export const Steps = ({current, text}: {current: number; text: Text}) =>
    <ol data-region="steps" className="list-unstyled d-flex align-items-center mb-3 p-0" aria-label={text('import_steps')}>
        {STEPS.map((step, index) => {
            const done = index < current;
            const last = index === STEPS.length - 1;
            const pending = index > current ? ' text-muted' : '';
            const state = index === current ? ' fw-bold' : pending;
            return <li key={step} className={`d-flex align-items-center gap-2${last ? '' : ' flex-grow-1'}${state}`}
                aria-current={index === current ? 'step' : undefined}>
                {done && <span className="badge rounded-pill bg-primary"><Icon name="i/checked" text={text} /></span>}
                {index === current && <span className="badge rounded-pill border border-primary text-primary">{index + 1}</span>}
                {index > current && <span className="badge rounded-pill border">{index + 1}</span>}
                <span>{text(step)}{done && <span className="visually-hidden"> ({text('import_step_done')})</span>}</span>
                {!last && <hr className={`flex-grow-1 my-0 mx-2${done ? ' border-primary opacity-100' : ''}`} />}
            </li>;
        })}
    </ol>;

/**
 * The review of a file and, once imported, what was created.
 *
 * @param props The file and its plan, the list it goes to, what to do with the choices and on closing, and the texts.
 * @returns The dialog.
 */
const ImportReview = ({upload, scope, onImport, onAgain, onClose, text}: {
    upload: ImportUpload;
    scope: Scope;
    /** Import with the choices made; resolves to the names of the new dashboards, or rejects when it failed. */
    onImport: (include: number[], replacements: Record<number, number>, enable: boolean) => Promise<string[]>;
    /** Choose another file. */
    onAgain: () => void;
    onClose: () => void;
    text: Text;
}) => {
    const {plan} = upload;
    const id = useId();
    const [included, setIncluded] = useState<number[]>(() => plan.dashboards.map((dashboard) => dashboard.index));
    const [replacements, setReplacements] = useState<Record<number, number>>({});
    const [enable, setEnable] = useState(false);
    const [busy, setBusy] = useState(false);
    const [created, setCreated] = useState<string[] | null>(null);
    const targets = useMemo(() => new Map(plan.targets.map((target) => [target.ref, target])), [plan.targets]);

    // Only the targets of the dashboards that are created are asked about.
    const used = new Set(plan.dashboards.filter((dashboard) => included.includes(dashboard.index))
        .flatMap((dashboard) => dashboard.audience));
    const missing = plan.targets.filter((target) => !target.found && used.has(target.ref));
    const matched = plan.targets.filter((target) => target.type !== 'all' && target.found && used.has(target.ref));

    /**
     * Create the dashboards chosen and show what was created.
     */
    const submit = async(): Promise<void> => {
        setBusy(true);
        try {
            setCreated(await onImport(included, replacements, enable));
        } catch {
            // The list says it failed; the review stays as it was, to be tried again.
        } finally {
            setBusy(false);
        }
    };

    if (created) {
        return <Dialog title={text('import_title')} icon="i/import" tone="success" large onClose={onClose} text={text}>
            <Steps current={2} text={text} />
            <p className="d-flex align-items-center gap-2" data-region="import-result">
                <span className="icon-box text-success"><Icon name="i/valid" text={text} /></span>
                {text('import_done', created.length)}
            </p>
            <ul className="mb-0">
                {created.map((name, index) => <li key={index}>{name}</li>)}
            </ul>
            {scope === 'site' && !enable && <p className="small text-muted mt-3 mb-0">{text('import_done_disabled')}</p>}
        </Dialog>;
    }

    return <Dialog title={text('import_title')} icon="i/import" tone="success" large onClose={onClose} text={text} footer={<>
        <button type="button" className="btn btn-secondary" onClick={onClose}>{text('core_cancel')}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onAgain} disabled={busy}>
            {text('import_again')}
        </button>
        <button type="button" className="btn btn-primary" data-action="confirm-import" disabled={busy || included.length === 0}
            onClick={() => void submit()}>{text('import_confirm', included.length)}</button>
    </>}>
        <Steps current={1} text={text} />
        <p className="text-muted">{text('import_review_intro', {file: upload.filename, count: plan.dashboards.length})}</p>

        {plan.notes.map((note) => <div key={note} className="alert alert-info d-flex gap-2 align-items-start" role="note">
            <Icon name="i/info" text={text} /><span>{note}</span>
        </div>)}

        <h6 className="mt-3">{text('import_dashboards')}</h6>
        <ul className="list-unstyled d-grid gap-2 mb-3" data-region="import-dashboards">
            {plan.dashboards.map((dashboard) => {
                const checked = included.includes(dashboard.index);
                const box = `${id}-dashboard-${dashboard.index}`;
                return <li key={dashboard.index} className={`card${checked ? '' : ' opacity-75'}`}>
                    <div className="card-body p-3 d-grid gap-2">
                        <div className="form-check mb-0">
                            <input className="form-check-input" type="checkbox" id={box} checked={checked}
                                onChange={(event) => setIncluded(event.target.checked
                                    ? [...included, dashboard.index].sort((a, b) => a - b)
                                    : included.filter((index) => index !== dashboard.index))} />
                            <label className="form-check-label fw-bold text-break" htmlFor={box}>{dashboard.name}</label>
                        </div>
                        {dashboard.description !== '' && <p className="small text-muted mb-0 text-break">
                            {dashboard.description}
                        </p>}
                        <p className="small mb-0">{text('import_contents', {
                            sections: text(dashboard.sections === 1 ? 'layout_sections_one' : 'layout_sections_many',
                                dashboard.sections),
                            blocks: text(dashboard.blocks === 1 ? 'import_blocks_one' : 'import_blocks_many', dashboard.blocks),
                        })}</p>
                        {dashboard.audience.length > 0 && <p className="small mb-0 d-flex flex-wrap gap-1 align-items-center">
                            <span className="text-muted">{text('col_audience')}:</span>
                            {dashboard.audience.map((ref) => {
                                const target = targets.get(ref);
                                return target && <span key={ref}
                                    className={`badge badge-soft rounded-pill text-bg-${target.found ? 'success' : 'warning'}`}>
                                    {target.type === 'all' ? target.label : `${target.typelabel}: ${target.label}`}
                                </span>;
                            })}
                        </p>}
                        {dashboard.warnings.length > 0 && <ul className="list-unstyled small mb-0 d-grid gap-1"
                            data-region="import-warnings">
                            {dashboard.warnings.map((warning) => <li key={warning} className="d-flex gap-2 align-items-start">
                                <span className="text-warning"><Icon name="i/warning" text={text} /></span>
                                <span>{warning}</span>
                            </li>)}
                        </ul>}
                    </div>
                </li>;
            })}
        </ul>

        {missing.length > 0 && <>
            <h6>{text('import_missing')}</h6>
            <p className="small text-muted">{text('import_missing_hint')}</p>
            <div className="d-grid gap-2 mb-3" data-region="import-missing">
                {missing.map((target) => {
                    const select = `${id}-target-${target.ref}`;
                    return <div key={target.ref} className="row g-2 align-items-center">
                        <label className="col-sm-5 col-form-label text-break" htmlFor={select}>
                            <span className="text-warning"><Icon name="i/invalid" text={text} /></span>{' '}
                            {target.typelabel}: <strong>{target.label}</strong>
                        </label>
                        <div className="col-sm-7">
                            <select className="form-select" id={select} value={replacements[target.ref] ?? 0}
                                onChange={(event) => setReplacements({...replacements, [target.ref]: Number(event.target.value)})}>
                                <option value={0}>{text('import_skip')}</option>
                                {target.choices.map((choice) => <option key={choice.id} value={choice.id}>
                                    {text('import_replace', choice.label)}
                                </option>)}
                            </select>
                        </div>
                    </div>;
                })}
            </div>
        </>}

        {matched.length > 0 && <p className="small mb-3 d-flex flex-wrap gap-1 align-items-center" data-region="import-matched">
            <span className="text-success"><Icon name="i/valid" text={text} /></span>
            <span>{text('import_matched', matched.length)}</span>
        </p>}

        {scope === 'site' && <div className="form-check form-switch mb-0">
            <input className="form-check-input" type="checkbox" role="switch" id={`${id}-enable`} checked={enable}
                onChange={(event) => setEnable(event.target.checked)} />
            <label className="form-check-label" htmlFor={`${id}-enable`}>{text('import_enable')}</label>
        </div>}
    </Dialog>;
};

export default ImportReview;
