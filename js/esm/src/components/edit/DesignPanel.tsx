/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The Design panel of a dashboard: a panel at the side of the page, which leaves the dashboard in sight, where every choice is a
 * tile, a switch or a colour, and the dashboard shows it at once. Cancel puts the dashboard back as it was; Save keeps it. The
 * title and the block drawer are drawn by the theme, so they change once the design is saved.
 *
 * The width can be a share of the page chosen with a slider. The colours are in one group: first a custom colour chosen with the
 * picker of the browser, then the colours of Bootstrap, then every other colour the theme of the site declares.
 *
 * @module     local_multidash/components/edit/DesignPanel
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useId, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {Icon} from '../common/ui';
import {tooltip} from '../../engine/tooltip';
import {
    VARIABLE_PREFIX, accentValue, colourLabel, hexOf, inkOn, isCustom, offeredColours, themeColours, variableOf,
} from '../../lib/themecolours';
import type {Design, Option, Text} from '../../types';

/**
 * A group of choices with its title.
 *
 * @param props The title, a line that explains it and the choices.
 * @returns The group.
 */
function Group({title, hint, children}: {title: string; hint?: string; children: ReactNode}) {
    return <fieldset className="d-flex flex-column">
        <legend className="h6 fw-bold">{title}</legend>
        {hint && <p className="small text-muted mb-0">{hint}</p>}
        {children}
    </fieldset>;
}

/**
 * A switch with its label and, under it, what it does.
 *
 * @param props Whether it is on, its label, what it does, a note and what to do when it changes.
 * @returns The switch.
 */
function Switch({checked, label, hint, note, onChange}: {
    checked: boolean;
    label: string;
    hint?: string;
    note?: string;
    onChange: (checked: boolean) => void;
}) {
    const id = useId();
    return <div className="form-check form-switch mb-0">
        <input className="form-check-input" type="checkbox" role="switch" id={id} checked={checked}
            onChange={(event) => onChange(event.target.checked)} />
        <label className="form-check-label" htmlFor={id}>{label}</label>
        {hint && <div className="small text-muted">{hint}</div>}
        {note && <div className="small text-info" role="status">{note}</div>}
    </div>;
}

/**
 * Tiles to choose one value of a property, each with a drawing of what it does.
 *
 * @param props The values, the one chosen, the drawing of each, how many tiles in a row and what to do with the choice.
 * @returns The tiles.
 */
function Tiles({options, value, drawing, columns = 2, onChange}: {
    options: Option[];
    value: string;
    drawing: (value: string) => ReactNode;
    columns?: 2 | 3;
    onChange: (value: string) => void;
}) {
    return <div className="row g-2">
        {options.map((option) => <div key={option.value} className={columns === 3 ? 'col-4' : 'col-6'}>
            <button
                type="button"
                className={`btn btn-outline-secondary w-100 h-100 d-flex flex-column align-items-stretch gap-2 p-2${
                    option.value === value ? ' active' : ''}`}
                aria-pressed={option.value === value}
                data-action="design-tile"
                onClick={() => onChange(option.value)}
            >
                {drawing(option.value)}
                <span className="small text-wrap text-break lh-sm">{option.label}</span>
            </button>
        </div>)}
    </div>;
}

/**
 * The colours, in one group: first a custom colour chosen with the picker of the browser, then the colours of Bootstrap, then
 * every other colour the theme declares, each once, leaving out the colours of Bootstrap again and the ones too light to see.
 * Every colour is a square of one size, and the one chosen has a check.
 *
 * @param props The colour chosen, the colours of Bootstrap, what to do with a choice and the texts.
 * @returns The colours.
 */
function Colours({accent, accents, onChange, text}: {
    accent: string;
    accents: Option[];
    onChange: (accent: string) => void;
    text: Text;
}) {
    const chosen = variableOf(accent);
    // Worked out once, when the panel opens: the colour chosen then stays on offer while others are tried.
    const colours = useMemo(() => offeredColours(themeColours(), accents.map(({value}) => value), chosen)
        .map((colour) => ({...colour, label: colourLabel(colour.name, text), ink: inkOn(`var(${colour.name})`)})), []);
    // The custom colour starts from the colour chosen, so the picker opens on it.
    const [custom, setCustom] = useState(() => hexOf(accentValue(accent)));
    const field = useRef<HTMLInputElement>(null);
    const ownChosen = isCustom(accent);
    const check = <span className="d-inline-flex" data-region="local_multidash-swatch-check">
        <Icon name="t/check" text={text} />
    </span>;
    // The field of colour is hidden behind its button, which opens its picker; a browser without showPicker clicks it.
    const pick = (): void => {
        const input = field.current;
        if (input) {
            input.value = custom;
            if (typeof input.showPicker === 'function') {
                input.showPicker();
            } else {
                input.click();
            }
        }
    };

    return <div className="d-flex flex-wrap gap-2" data-region="local_multidash-swatches">
        <span className="d-inline-flex position-relative" data-region="local_multidash-custom">
            <button
                type="button"
                className="btn btn-icon"
                style={{color: inkOn(custom), backgroundColor: ownChosen ? custom : undefined}}
                aria-pressed={ownChosen}
                ref={tooltip}
                aria-label={text('design_colour_custom')}
                data-region="local_multidash-swatch"
                data-action="design-custom"
                onClick={pick}
            >
                {ownChosen && check}
            </button>
            <input ref={field} type="color" defaultValue={custom} tabIndex={-1} aria-hidden="true" data-action="design-custom-value"
                onChange={(event) => {
                    const value = event.target.value.toLowerCase();
                    setCustom(value);
                    onChange(value);
                }} />
        </span>
        {accents.map((option) => <button
            key={option.value}
            type="button"
            className={`btn btn-icon text-bg-${option.value}`}
            aria-pressed={option.value === accent}
            ref={tooltip}
            aria-label={option.label}
            data-region="local_multidash-swatch"
            data-action="design-accent"
            data-value={option.value}
            onClick={() => onChange(option.value)}
        >
            {option.value === accent && check}
        </button>)}
        {colours.map((colour) => <button
            key={colour.name}
            type="button"
            className="btn btn-icon"
            style={{backgroundColor: `var(${colour.name})`, color: colour.ink}}
            aria-pressed={colour.name === chosen}
            aria-label={colour.label}
            ref={tooltip}
            data-region="local_multidash-swatch"
            data-action="design-colour"
            data-value={colour.name}
            onClick={() => onChange(VARIABLE_PREFIX + colour.name)}
        >
            {colour.name === chosen && check}
        </button>)}
    </div>;
}

/**
 * Draw the panel.
 *
 * @param props The design as it is kept, the one being chosen, the values of each property, whether it is being kept, what to
 * do on each change, on cancel and on save, and the texts.
 * @returns The panel.
 */
export default function DesignPanel({saved, design, options, percent, busy, onChange, onCancel, onSave, text}: {
    saved: Design;
    design: Design;
    options: Record<'width' | 'surface' | 'density' | 'accent', Option[]>;
    /** The narrowest and the widest share of the page a dashboard can take, in percent. */
    percent: [number, number];
    busy: boolean;
    onChange: (design: Design) => void;
    onCancel: () => void;
    onSave: () => void;
    text: Text;
}) {
    const titleId = useId();
    const root = useRef<HTMLDivElement>(null);
    const set = <K extends keyof Design>(key: K, value: Design[K]): void => onChange({...design, [key]: value});
    const changed = (Object.keys(design) as (keyof Design)[]).some((key) => design[key] !== saved[key]);
    const share = /^\d+$/.test(design.width) ? Number(design.width) : null;
    const lastShare = useRef(share ?? 80);
    const shareId = useId();
    // The panel opens under the navigation bar of the theme, as the drawers of Moodle do.
    const [top] = useState(() => Math.max(0, document.querySelector('.navbar.fixed-top')?.getBoundingClientRect().bottom ?? 0));

    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        root.current?.querySelector<HTMLElement>('.btn-close')?.focus();
        // On a wide screen the page makes room for the panel, as it does for the drawers of Moodle, so the whole dashboard stays
        // in sight while it is designed.
        document.body.classList.add('lmd-design-open');
        return () => {
            document.body.classList.remove('lmd-design-open');
            previous?.focus();
        };
    }, []);

    return createPortal(<div className="lmd">
        <div ref={root} className="offcanvas offcanvas-end show" tabIndex={-1} role="dialog" aria-labelledby={titleId}
            style={{top, height: `calc(100% - ${top}px)`}}
            data-region="local_multidash-design" onKeyDown={(event) => event.key === 'Escape' && onCancel()}>
            <div className="offcanvas-header border-bottom gap-3">
                <span className="icon-box text-warning"><Icon name="local_multidash/design" text={text} /></span>
                <h5 className="offcanvas-title me-auto mb-0" id={titleId}>{text('design_title')}</h5>
                <button type="button" className="btn-close" aria-label={text('core_closebuttontitle')} onClick={onCancel} />
            </div>
            <div className="offcanvas-body d-flex flex-column">
                <Group title={text('design_header')}>
                    <Switch checked={design.showtitle} label={text('design_showtitle')}
                        note={design.showtitle !== saved.showtitle ? text('design_onsave') : undefined}
                        onChange={(value) => set('showtitle', value)} />
                    <Switch checked={design.showdescription} label={text('design_showdescription')}
                        hint={text('design_showdescription_help')} onChange={(value) => set('showdescription', value)} />
                </Group>
                <Group title={text('design_page')}>
                    <Tiles options={options.width} value={share === null ? design.width : 'custom'} columns={3}
                        onChange={(value) => set('width', value === 'custom' ? String(lastShare.current) : value)}
                        drawing={(value) => <span className="d-flex justify-content-center" data-region="local_multidash-sample"
                            data-width={value} aria-hidden="true"><span /></span>} />
                    {share !== null && <div data-region="local_multidash-share">
                        <label className="form-label small mb-1" htmlFor={shareId}>{text('design_width_share', share)}</label>
                        <input id={shareId} type="range" className="form-range" min={percent[0]} max={percent[1]} step={5}
                            value={share} onChange={(event) => {
                                lastShare.current = Number(event.target.value);
                                set('width', event.target.value);
                            }} />
                    </div>}
                    <Switch checked={design.drawer} label={text('design_drawer')} hint={text('design_drawer_help')}
                        note={design.drawer !== saved.drawer ? text('design_onsave') : undefined}
                        onChange={(value) => set('drawer', value)} />
                </Group>
                <Group title={text('design_blocks')} hint={text('design_blocks_help')}>
                    <Tiles options={options.surface} value={design.surface} columns={3} onChange={(value) => set('surface', value)}
                        drawing={(value) => <span className="d-flex" data-region="local_multidash-sample" data-surface={value}
                            aria-hidden="true"><span /></span>} />
                </Group>
                <Group title={text('design_spacing')}>
                    <Tiles options={options.density} value={design.density} onChange={(value) => set('density', value)}
                        drawing={(value) => <span className="d-flex flex-column" data-region="local_multidash-sample"
                            data-density={value} aria-hidden="true"><span /><span /></span>} />
                </Group>
                <Group title={text('design_colour')} hint={text('design_colour_help')}>
                    <Colours accent={design.accent} accents={options.accent} onChange={(value) => set('accent', value)}
                        text={text} />
                </Group>
            </div>
            <div className="d-flex justify-content-end gap-2 border-top p-3">
                <button type="button" className="btn btn-secondary" onClick={onCancel}>{text('core_cancel')}</button>
                <button type="button" className="btn btn-primary" disabled={busy || !changed} onClick={onSave}>
                    {text('core_savechanges')}
                </button>
            </div>
        </div>
    </div>, document.body);
}
