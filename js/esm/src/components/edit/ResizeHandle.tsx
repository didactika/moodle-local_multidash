/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The handle between two columns of a section. Dragging it, or pressing the arrows while it has the focus, gives one column
 * the width the other loses, a twelfth of the row at a time, never leaving a column narrower than the least.
 *
 * @module     local_multidash/components/edit/ResizeHandle
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useRef, useState} from 'react';
import type {Text} from '../../types';

/** Where a drag started. */
interface Start {
    x: number;
    widths: number[];
    /** The width of a twelfth of the row, in pixels. */
    unit: number;
}

/**
 * The widths after moving the line between a column and the next one.
 *
 * @param widths The widths before.
 * @param index The column on the left of the line.
 * @param delta How many twelfths the line moves to the right; negative to the left.
 * @param least The least width of a column.
 * @returns The widths after.
 */
export const shift = (widths: number[], index: number, delta: number, least: number): number[] => {
    const pair = widths[index] + widths[index + 1];
    const left = Math.max(least, Math.min(pair - least, widths[index] + delta));
    const next = [...widths];
    next[index] = left;
    next[index + 1] = pair - left;
    return next;
};

/**
 * Draw the handle.
 *
 * @param props The widths of the section, the column on its left, the least width, what to do while it moves and when it
 * stops, and the texts.
 * @returns The handle.
 */
export default function ResizeHandle({widths, index, least, grid, disabled, onMove, onDone, text}: {
    widths: number[];
    index: number;
    least: number;
    grid: number;
    disabled: boolean;
    onMove: (widths: number[]) => void;
    /** Keep the widths; the second ones are where they started, which come back if they cannot be kept. */
    onDone: (widths: number[], before: number[]) => void;
    text: Text;
}) {
    const start = useRef<Start | null>(null);
    const last = useRef<number[]>(widths);
    const [dragging, setDragging] = useState(false);
    const rtl = document.dir === 'rtl';
    const label = text('resize_label', {left: index + 1, right: index + 2});

    return <div
        role="separator"
        tabIndex={disabled ? -1 : 0}
        aria-orientation="vertical"
        aria-label={label}
        aria-valuemin={least}
        aria-valuemax={widths[index] + widths[index + 1] - least}
        aria-valuenow={widths[index]}
        aria-valuetext={text('resize_value', {left: widths[index], right: widths[index + 1], grid})}
        data-region="local_multidash-resize"
        data-dragging={dragging ? '1' : undefined}
        onPointerDown={(event) => {
            if (disabled || event.button !== 0) {
                return;
            }
            const row = event.currentTarget.parentElement?.parentElement;
            if (!row) {
                return;
            }
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = {x: event.clientX, widths, unit: row.clientWidth / grid};
            last.current = widths;
            setDragging(true);
        }}
        onPointerMove={(event) => {
            const from = start.current;
            if (!from) {
                return;
            }
            const delta = Math.round((event.clientX - from.x) / from.unit) * (rtl ? -1 : 1);
            const next = shift(from.widths, index, delta, least);
            if (next[index] !== last.current[index]) {
                last.current = next;
                onMove(next);
            }
        }}
        onPointerUp={() => {
            const from = start.current;
            start.current = null;
            setDragging(false);
            if (from && last.current[index] !== from.widths[index]) {
                onDone(last.current, from.widths);
            }
        }}
        onPointerCancel={() => {
            const from = start.current;
            start.current = null;
            setDragging(false);
            if (from) {
                onMove(from.widths);
            }
        }}
        onKeyDown={(event) => {
            const steps: Record<string, number> = {ArrowLeft: -1, ArrowRight: 1};
            if (disabled || !(event.key in steps)) {
                return;
            }
            event.preventDefault();
            const next = shift(widths, index, steps[event.key] * (rtl ? -1 : 1), least);
            if (next[index] !== widths[index]) {
                onMove(next);
                onDone(next, widths);
            }
        }}
    >
        <span className="badge text-bg-dark" data-region="local_multidash-resize-value" aria-hidden="true">
            {widths[index]} · {widths[index + 1]}
        </span>
    </div>;
}
