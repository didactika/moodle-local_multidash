/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The place under a section where a new one goes: a line with a button that opens the splits the new section can start
 * with. Choosing one adds the section.
 *
 * @module     local_multidash/components/edit/InsertSection
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {Icon, Menu} from '../common/ui';
import {SplitItems} from './SectionTools';
import type {Text} from '../../types';

/**
 * Draw the place.
 *
 * @param props The splits offered, whether another section fits, whether a change is being kept, what to do with the choice
 * and the texts.
 * @returns The place.
 */
export default function InsertSection({presets, full, busy, onInsert, text}: {
    presets: number[][];
    full: boolean;
    busy: boolean;
    onInsert: (widths: number[]) => void;
    text: Text;
}) {
    return <div className="d-flex align-items-center gap-3 my-2" data-region="local_multidash-insert-line">
        <hr className="flex-grow-1 my-0" />
        <Menu
            name="insert"
            buttonClass="btn btn-outline-secondary btn-sm rounded-pill"
            disabled={busy || full}
            label={full ? text('insert_full') : text('action_section_add')}
            button={<><Icon name="t/add" text={text} /><span>{text('action_section_add')}</span></>}
        >
            {(close) => <>
                <h6 className="dropdown-header">{text('insert_title')}</h6>
                <SplitItems presets={presets} text={text} onChoose={(widths) => {
                    close();
                    onInsert(widths);
                }} />
            </>}
        </Menu>
        <hr className="flex-grow-1 my-0" />
    </div>;
}
