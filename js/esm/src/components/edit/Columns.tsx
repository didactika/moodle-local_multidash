/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A small drawing of how a section is split: one bar for each column, as wide as the column.
 *
 * @module     local_multidash/components/edit/Columns
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Draw the split.
 *
 * @param props The widths of the columns and whether the drawing is the large one of a choice.
 * @returns The drawing.
 */
export default function Columns({widths, large = false}: {widths: number[]; large?: boolean}) {
    return <span className="d-flex gap-1" data-region="local_multidash-columns" data-size={large ? 'large' : 'small'}
        aria-hidden="true">
        {widths.map((width, index) => <span key={index} style={{flexGrow: width}} />)}
    </span>;
}

/**
 * Whether two splits are the same.
 *
 * @param a A split.
 * @param b Another split.
 * @returns Whether they are.
 */
export const sameSplit = (a: number[], b: number[]): boolean => a.length === b.length && a.every((width, at) => width === b[at]);
