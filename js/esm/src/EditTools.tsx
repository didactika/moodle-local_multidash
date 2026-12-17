/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tools of edit mode of a dashboard. The icons on the line of the title open the Design panel and the dialogs of the name
 * and description and of who can see it; while nobody can, the way out asks first. In the page, every
 * section gets its tools over it, a handle between each two of its columns and, under it, the place to add a new section;
 * they are drawn into the places the server left for them, so the blocks Moodle drew stay as they are.
 *
 * Every change shows at once and is kept without drawing the page again: the server drew every column a section could have
 * and spare sections, so splitting, adding, moving or removing a section only shows, hides or moves what is already on the
 * page, and the blocks of a column that goes move to where the server moves them.
 *
 * @module     local_multidash/EditTools
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {createPortal} from 'react-dom';
import {Dialog} from './components/common/ui';
import DesignPanel from './components/edit/DesignPanel';
import InsertSection from './components/edit/InsertSection';
import ResizeHandle from './components/edit/ResizeHandle';
import SectionTools from './components/edit/SectionTools';
import {startDrag} from './engine/dragsort';
import {arrange, blockCount, columnElement, moveBlocks, sectionElement} from './engine/sections';
import {showModalForm} from './engine/modalform';
import {whilePending} from './engine/pending';
import {installSelectMenus} from './engine/selectmenu';
import {createText} from './engine/text';
import {addToast} from './engine/toast';
import {accentValue, isCustom, variableOf} from './lib/themecolours';
import {saveDesign, saveSections} from './repository';
import type {Design, EditToolsProps, Section} from './types';
import {holdTooltipsToPointer} from './engine/tooltip';

/** Where the page keeps, across its reload, the message of what was saved. */
const SAVED_KEY = 'local_multidash_saved';

/** How the class of the page for a width chosen by hand starts; the share of the page follows. */
const WIDTH_CLASS = 'local-multidash-width-';

/**
 * Show the design on the dashboard, before it is kept: what the page draws itself, and not what the theme draws.
 *
 * @param design The design.
 */
const drawDesign = (design: Design): void => {
    const root = document.querySelector<HTMLElement>('[data-region="local_multidash-dashboard"]');
    if (root) {
        const named = !variableOf(design.accent) && !isCustom(design.accent);
        const custom = /^\d+$/.test(design.width);
        root.dataset.surface = design.surface;
        root.dataset.density = design.density;
        root.dataset.accent = named ? design.accent : 'variable';
        root.dataset.width = custom ? 'custom' : design.width;
        root.style.setProperty('--lmd-accent', named ? '' : accentValue(design.accent));
        const description = root.querySelector<HTMLElement>('[data-region="local_multidash-description"]');
        if (description) {
            description.hidden = !design.showdescription;
        }
    }
    // The page keeps to the width, the title and the tools of the header included, as the server draws it.
    document.body.classList.toggle('limitedwidth', design.width === 'limited');
    Array.from(document.body.classList).filter((name) => name.startsWith(WIDTH_CLASS))
        .forEach((name) => document.body.classList.remove(name));
    if (/^\d+$/.test(design.width)) {
        document.body.classList.add(WIDTH_CLASS + design.width);
    }
};

/**
 * The sections with one moved to another place.
 *
 * @param sections The sections.
 * @param from Where it is.
 * @param to Where it goes.
 * @returns The sections after.
 */
const moved = (sections: Section[], from: number, to: number): Section[] => {
    const next = [...sections];
    const [section] = next.splice(from, 1);
    next.splice(to, 0, section);
    return next;
};

/**
 * Draw the page again, and say once it is drawn that what changed was kept.
 *
 * @param message What to say.
 */
const reloadSaying = (message: string): void => {
    window.sessionStorage.setItem(SAVED_KEY, message);
    window.location.reload();
};

/** Whether two lists of sections are in the same order. */
const sameOrder = (a: Section[], b: Section[]): boolean =>
    a.length === b.length && a.every((section, at) => section.id === b[at].id);

const EditTools = ({id, name, sections: initial, spares: initialSpares, presets, limits, design: initialDesign, options, strings}:
    EditToolsProps) => {
    const text = useMemo(() => createText(strings), [strings]);
    const [sections, setSections] = useState(initial);
    const [spares, setSpares] = useState(initialSpares);
    const [busy, setBusy] = useState(false);
    const [dragging, setDragging] = useState<string | null>(null);
    const [removing, setRemoving] = useState<number | null>(null);
    const [designing, setDesigning] = useState(false);
    const [savedDesign, setSavedDesign] = useState(initialDesign);
    const [design, setDesign] = useState(initialDesign);
    const current = useRef({sections: initial, spares: initialSpares});
    current.current = {sections, spares};

    useEffect(() => holdTooltipsToPointer(), []);
    useEffect(() => {
        installSelectMenus();
        const message = window.sessionStorage.getItem(SAVED_KEY);
        if (message) {
            window.sessionStorage.removeItem(SAVED_KEY);
            void addToast(message, {type: 'success'});
        }
        // The icons are drawn by the server on the line of the title.
        const open = (event: MouseEvent): void => {
            const button = event.target instanceof Element
                ? event.target.closest<HTMLElement>('[data-action^="local_multidash-"]') : null;
            const action = button?.dataset.action;
            if (action === 'local_multidash-design') {
                setDesigning(true);
            } else if (action === 'local_multidash-details') {
                void showModalForm<{name: string; description: string}>({
                    formClass: 'local_multidash\\form\\details_form',
                    args: {id},
                    title: text('action_details'),
                    returnFocus: button,
                }, (saved) => {
                    const description = document.querySelector<HTMLElement>('[data-region="local_multidash-description"]');
                    if (saved.name !== name || !description) {
                        reloadSaying(text('toast_saved'));
                        return;
                    }
                    description.innerHTML = saved.description;
                    void addToast(text('toast_saved'), {type: 'success'});
                });
            } else if (action === 'local_multidash-audience') {
                const leave = button?.dataset.leave;
                void showModalForm<{nobody: boolean}>({
                    formClass: 'local_multidash\\form\\audience_form',
                    args: {id},
                    title: text('action_audience'),
                    returnFocus: button,
                }, (saved) => {
                    if (leave && !saved.nobody) {
                        window.location.href = leave;
                    } else if (saved.nobody !== Boolean(document.querySelector('[data-region="local_multidash-nobody"]'))) {
                        reloadSaying(text('toast_saved'));
                    } else {
                        void addToast(text('toast_saved'), {type: 'success'});
                    }
                });
            }
        };
        document.addEventListener('click', open);
        return () => document.removeEventListener('click', open);
    }, []);

    useLayoutEffect(() => arrange(sections, spares, limits.columns, text), [sections, spares, limits.columns, text]);
    useEffect(() => drawDesign(design), [design]);

    /**
     * Keep the sections, already shown on the page. When they cannot be kept, the page goes back to them as they were or, when
     * blocks were moved, is drawn again as the server has it.
     *
     * @param next The sections.
     * @param change What else changes: the spare sections, the sections before and whether blocks moved.
     */
    const keep = async(next: Section[], change: {spares?: string[]; before?: Section[]; blocks?: boolean} = {}): Promise<void> => {
        const before = change.before ?? current.current.sections;
        const sparesBefore = current.current.spares;
        current.current = {sections: next, spares: change.spares ?? sparesBefore};
        setSections(next);
        if (change.spares) {
            setSpares(change.spares);
        }
        setBusy(true);
        try {
            const kept = await whilePending('edit:sections', () => saveSections(id, next));
            if (!sameOrder(kept, next)) {
                window.location.reload();
                return;
            }
            current.current = {...current.current, sections: kept};
            setSections(kept);
        } catch {
            if (change.blocks) {
                window.location.reload();
                return;
            }
            current.current = {sections: before, spares: sparesBefore};
            setSections(before);
            setSpares(sparesBefore);
            void addToast(text('error_save'), {type: 'danger'});
        } finally {
            setBusy(false);
        }
    };

    /**
     * Keep the design; when the theme draws part of it, draw the page again.
     */
    const keepDesign = async(): Promise<void> => {
        setBusy(true);
        try {
            const kept = await whilePending('edit:design', () => saveDesign(id, design));
            if (kept.drawer !== savedDesign.drawer || kept.showtitle !== savedDesign.showtitle) {
                reloadSaying(text('toast_saved'));
                return;
            }
            setSavedDesign(kept);
            setDesign(kept);
            setDesigning(false);
            void addToast(text('toast_saved'), {type: 'success'});
        } catch {
            void addToast(text('error_save'), {type: 'danger'});
        } finally {
            setBusy(false);
        }
    };

    /**
     * Split a section in other columns; the blocks of the columns that go move to the last one left.
     *
     * @param index The section.
     * @param widths Its new columns.
     */
    const split = (index: number, widths: number[]): void => {
        const section = sections[index];
        let blocks = false;
        for (let column = widths.length; column < section.widths.length; column++) {
            blocks = moveBlocks(columnElement(section.id, column), columnElement(section.id, widths.length - 1)) || blocks;
        }
        void keep(sections.map((item, at) => at === index ? {...section, widths} : item), {blocks});
    };

    /**
     * Add a section under another, made of the first spare section.
     *
     * @param index The section above it.
     * @param widths Its columns.
     */
    const insert = (index: number, widths: number[]): void => {
        const [spare, ...rest] = spares;
        if (spare === undefined) {
            return;
        }
        const next = [...sections];
        next.splice(index + 1, 0, {id: spare, widths});
        void keep(next, {spares: rest});
    };

    /**
     * Remove a section; its blocks move to the first column of the section above it, or of the one below when it is the first.
     *
     * @param index The section.
     */
    const remove = (index: number): void => {
        const section = sections[index];
        const target = sections[index === 0 ? 1 : index - 1];
        let blocks = false;
        for (let column = 0; column < limits.columns; column++) {
            blocks = moveBlocks(columnElement(section.id, column), columnElement(target.id, 0)) || blocks;
        }
        void keep(sections.filter((_, at) => at !== index), {spares: [section.id, ...spares], blocks});
    };

    /**
     * Start dragging a section by its handle. While it is dragged every section shows only its bar, so all of them fit the
     * window, and the new order is kept when it is let go.
     *
     * @param sectionId The section.
     * @param event The pointer pressing the handle.
     */
    const drag = (sectionId: string, event: ReactPointerEvent<HTMLButtonElement>): void => {
        if (busy || event.button !== 0) {
            return;
        }
        event.preventDefault();
        const root = document.querySelector<HTMLElement>('[data-region="local_multidash-dashboard"]');
        startDrag({
            id: sectionId,
            ids: () => current.current.sections.map((section) => section.id),
            element: sectionElement,
            settle: false,
            onStart: () => {
                setDragging(sectionId);
                root?.setAttribute('data-sorting', '1');
                document.body.classList.add('local-multidash-dragging');
            },
            onMove: (ids) => {
                const next = ids.map((id) => current.current.sections.find((section) => section.id === id) as Section);
                current.current = {...current.current, sections: next};
                arrange(next, current.current.spares, limits.columns, text);
                setSections(next);
            },
            onEnd: () => {
                setDragging(null);
                root?.removeAttribute('data-sorting');
                document.body.classList.remove('local-multidash-dragging');
                const node = sectionElement(sectionId);
                node?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
                node?.querySelector<HTMLElement>('[data-region="local_multidash-section-handle"]')?.focus({preventScroll: true});
            },
            onDrop: (before, after) => {
                if (before.join() !== after.join()) {
                    const order = (ids: string[]): Section[] => ids.map((id) =>
                        current.current.sections.find((section) => section.id === id) as Section);
                    void keep(order(after), {before: order(before)});
                }
            },
        }, event);
    };

    const portals = sections.map((section, index) => {
        const tools = document.querySelector(`[data-region="local_multidash-section-tools"][data-section="${section.id}"]`);
        const below = document.querySelector(`[data-region="local_multidash-insert"][data-after="${section.id}"]`);
        const handles = section.widths.slice(0, -1).map((_, column) => {
            const element = columnElement(section.id, column);
            return element && createPortal(<ResizeHandle
                widths={section.widths}
                index={column}
                least={limits.width}
                grid={limits.grid}
                disabled={busy}
                text={text}
                onMove={(widths) => setSections((list) => list.map((item) => item.id === section.id ? {...item, widths} : item))}
                onDone={(widths, before) => {
                    // The sections already show the new widths: what goes back if they cannot be kept is the start.
                    const sectionsWith = (value: number[]): Section[] =>
                        current.current.sections.map((item) => item.id === section.id ? {...item, widths: value} : item);
                    void keep(sectionsWith(widths), {before: sectionsWith(before)});
                }}
            />, element, `${section.id}-${column}`);
        });
        return [
            tools && createPortal(<SectionTools
                section={section}
                index={index}
                count={sections.length}
                presets={presets}
                busy={busy}
                dragging={dragging === section.id}
                text={text}
                onSplit={(widths) => split(index, widths)}
                onKeepGaps={() => void keep(sections.map((item, at) => at === index ? {...item, keepgaps: !item.keepgaps} : item))}
                onDrag={(event) => drag(section.id, event)}
                onStep={(direction) => void keep(moved(sections, index, index + direction))}
                onRemove={() => blockCount(section.id) > 0 ? setRemoving(index) : remove(index)}
            />, tools, `tools-${section.id}`),
            below && createPortal(<InsertSection
                presets={presets}
                full={spares.length === 0}
                busy={busy || dragging !== null}
                text={text}
                onInsert={(widths) => insert(index, widths)}
            />, below, `insert-${section.id}`),
            ...handles,
        ];
    });

    const removed = removing === null ? null : sections[removing];

    return <>
        {portals}
        {designing && <DesignPanel
            saved={savedDesign}
            design={design}
            options={options}
            percent={[limits.minpercent, limits.maxpercent]}
            busy={busy}
            text={text}
            onChange={setDesign}
            onCancel={() => {
                setDesign(savedDesign);
                setDesigning(false);
            }}
            onSave={() => void keepDesign()}
        />}
        {removed && removing !== null && <Dialog
            title={text('remove_section_title', text('section_label', removing + 1))}
            icon="t/delete"
            tone="danger"
            text={text}
            onClose={() => setRemoving(null)}
            footer={<>
                <button type="button" className="btn btn-secondary" onClick={() => setRemoving(null)}>{text('core_cancel')}</button>
                <button type="button" className="btn btn-danger" disabled={busy} onClick={() => {
                    setRemoving(null);
                    remove(removing);
                }}>{text('action_section_remove_confirm')}</button>
            </>}
        >
            <p className="mb-0">{text(removing === 0 ? 'remove_section_below' : 'remove_section_above')}</p>
        </Dialog>}
    </>;
};

export default EditTools;
