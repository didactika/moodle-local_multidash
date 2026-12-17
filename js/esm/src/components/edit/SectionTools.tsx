/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tools of one section in edit mode, drawn over it: the handle that moves it (dragged, or with the arrow keys while it
 * has the focus), its name, the menu with the splits it can take and whether an empty column keeps its room, with its help
 * in a tooltip, and the button that removes it. Any other split is made by dragging the handles between its columns.
 *
 * @module     local_multidash/components/edit/SectionTools
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import type {PointerEvent as ReactPointerEvent} from 'react';
import {Icon, Menu} from '../common/ui';
import {stepOf} from '../../engine/dragsort';
import {tooltip} from '../../engine/tooltip';
import Columns, {sameSplit} from './Columns';
import type {Section, Text} from '../../types';

/**
 * The splits a section can take, as the items of a menu, each one a drawing of its columns with its name.
 *
 * @param props The splits, the one in use, what to do with the choice and the texts.
 * @returns The items.
 */
export function SplitItems({presets, current, onChoose, text}: {
    presets: number[][];
    current?: number[];
    onChoose: (widths: number[]) => void;
    text: Text;
}) {
    return <>
        {presets.map((preset) => {
            const active = current !== undefined && sameSplit(preset, current);
            return <button
                key={preset.join('-')}
                type="button"
                className={`dropdown-item d-flex align-items-center gap-3${active ? ' active' : ''}`}
                aria-pressed={current === undefined ? undefined : active}
                onClick={() => onChoose(preset)}
            >
                <Columns widths={preset} />
                <span>{text(`preset_${preset.join('_')}`)}</span>
            </button>;
        })}
    </>;
}

/**
 * Draw the tools.
 *
 * @param props The section, its place, how many there are, the splits offered, whether a change is being kept, whether it
 * is being dragged, what each tool does and the texts.
 * @returns The tools.
 */
export default function SectionTools({
    section, index, count, presets, busy, dragging, onSplit, onKeepGaps, onDrag, onStep, onRemove, text,
}: {
    section: Section;
    index: number;
    count: number;
    presets: number[][];
    busy: boolean;
    dragging: boolean;
    onSplit: (widths: number[]) => void;
    onKeepGaps: () => void;
    onDrag: (event: ReactPointerEvent<HTMLButtonElement>) => void;
    onStep: (direction: -1 | 1) => void;
    onRemove: () => void;
    text: Text;
}) {
    const name = text('section_label', index + 1);
    const custom = !presets.some((preset) => sameSplit(preset, section.widths));
    const still = count === 1;

    return <div className="d-flex flex-wrap align-items-center gap-2" data-region="local_multidash-section-bar">
        <button
            type="button"
            className="btn btn-link btn-icon btn-sm"
            data-region="local_multidash-section-handle"
            data-dragging={dragging ? '1' : undefined}
            ref={tooltip}
            aria-label={text('action_section_drag', name)}
            disabled={busy || still}
            onPointerDown={onDrag}
            onKeyDown={(event) => {
                const direction = stepOf(event.key);
                if (direction === 0) {
                    return;
                }
                event.preventDefault();
                const target = index + direction;
                if (target >= 0 && target < count) {
                    onStep(direction);
                }
            }}
        >
            <Icon name="i/dragdrop" text={text} />
        </button>
        <span className="fw-semibold small text-muted">{name}</span>
        <div className="d-flex align-items-center gap-1 ms-auto">
            <Menu
                name="split"
                place="end"
                buttonClass="btn btn-outline-secondary btn-sm dropdown-toggle"
                disabled={busy}
                label={text('split_label', {section: name})}
                button={<>
                    <Columns widths={section.widths} />
                    <span>{custom ? section.widths.join(' · ') : text('action_columns')}</span>
                </>}
            >
                {(close) => <>
                    <h6 className="dropdown-header">{text('split_title')}</h6>
                    <SplitItems presets={presets} current={section.widths} text={text} onChoose={(widths) => {
                        close();
                        if (!sameSplit(widths, section.widths)) {
                            onSplit(widths);
                        }
                    }} />
                    <p className="small text-muted px-3 pt-2 mb-0" data-region="local_multidash-split-hint">
                        {text('split_custom_help')}
                    </p>
                    <div className="dropdown-divider" />
                    <div className="d-flex align-items-center pe-2">
                        <button type="button" className="dropdown-item d-flex align-items-center gap-2"
                            aria-pressed={Boolean(section.keepgaps)} onClick={() => {
                                close();
                                onKeepGaps();
                            }}>
                            <span className="lmd-check" aria-hidden="true" />
                            {text('section_keepgaps')}
                        </button>
                        <button type="button" className="btn btn-link btn-icon btn-sm" ref={tooltip}
                            data-tooltip={text('section_keepgaps_help')}
                            aria-label={text('core_helpprefix2', text('section_keepgaps'))}>
                            <Icon name="help" text={text} />
                        </button>
                    </div>
                </>}
            </Menu>
            <button
                type="button"
                className="btn btn-link btn-icon btn-sm text-danger"
                ref={tooltip}
                aria-label={text('action_section_remove', name)}
                disabled={busy || still}
                onClick={onRemove}
            >
                <Icon name="t/delete" text={text} />
            </button>
        </div>
    </div>;
}
