// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * The tools of edit mode of a dashboard. The icons on the line of the title open the Design panel and the dialogs of the name
 * and description and of who can see it; while nobody can, the way out asks first. In the page, every section gets its tools
 * over it, a handle between each two of its columns and, under it, the place to add a new section; they are drawn into the
 * places the server left for them, so the blocks Moodle drew stay as they are.
 *
 * Every change shows at once and is kept without drawing the page again: the server drew every column a section could have
 * and spare sections, so splitting, adding, moving or removing a section only shows, hides or moves what is already on the
 * page, and the blocks of a column that goes move to where the server moves them.
 *
 * @module     local_multidash/edit
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalDeleteCancel from 'core/modal_delete_cancel';
import ModalEvents from 'core/modal_events';
import Templates from 'core/templates';
import {add as addToast} from 'core/toast';
import {startDrag} from './local/common/dragsort';
import {close as closeMenu, install as installMenus} from './local/common/menu';
import {showModalForm} from './local/common/modalform';
import {startPending, whilePending} from './local/common/pending';
import {install as installSelectMenus} from './local/common/selectmenu';
import {dropTooltips, holdTooltipsToPointer} from './local/common/tooltips';
import {createText, escape} from './local/common/text';
import {saveDesign, saveSections} from './repository';
import Selectors from './selectors';
import {openDesign} from './local/edit/design';
import {arrange, blockCount, columnElement, moveBlocks, sectionElement} from './local/edit/sections';
import {accentValue, isCustom, variableOf} from './local/edit/themecolours';

/** Where the page keeps, across its reload, the message of what was saved. */
const SAVED_KEY = 'local_multidash_saved';

/** How the class of the page for a width chosen by hand starts; the share of the page follows. */
const WIDTH_CLASS = 'local-multidash-width-';

/** The places the server left for the tools of a section and for the line under it, and the handles between columns. */
const TOOLS = Selectors.edit.sectionTools;
const INSERT = Selectors.edit.insert;
const RESIZE = Selectors.edit.resize;

/**
 * Show the design on the dashboard, before it is kept: what the page draws itself, and not what the theme draws.
 *
 * @param {Object} design The design.
 */
const drawDesign = (design) => {
    const root = document.querySelector(Selectors.view.dashboard);
    if (root) {
        const named = !variableOf(design.accent) && !isCustom(design.accent);
        const custom = /^\d+$/.test(design.width);
        root.dataset.surface = design.surface;
        root.dataset.density = design.density;
        root.dataset.accent = named ? design.accent : 'variable';
        root.dataset.width = custom ? 'custom' : design.width;
        root.style.setProperty('--lmd-accent', named ? '' : accentValue(design.accent));
        const description = root.querySelector(Selectors.view.description);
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
 * The widths after moving the line between a column and the next one.
 *
 * @param {number[]} widths The widths before.
 * @param {number} index The column on the left of the line.
 * @param {number} delta How many twelfths the line moves to the right; negative to the left.
 * @param {number} least The least width of a column.
 * @returns {number[]}
 */
const shift = (widths, index, delta, least) => {
    const pair = widths[index] + widths[index + 1];
    const left = Math.max(least, Math.min(pair - least, widths[index] + delta));
    const next = [...widths];
    next[index] = left;
    next[index + 1] = pair - left;
    return next;
};

/**
 * The sections with one moved to another place.
 *
 * @param {Array} sections The sections.
 * @param {number} from Where it is.
 * @param {number} to Where it goes.
 * @returns {Array}
 */
const moved = (sections, from, to) => {
    const next = [...sections];
    const [section] = next.splice(from, 1);
    next.splice(to, 0, section);
    return next;
};

/**
 * Whether two splits are the same.
 *
 * @param {number[]} a A split.
 * @param {number[]} b Another split.
 * @returns {boolean}
 */
const sameSplit = (a, b) => a.length === b.length && a.every((width, at) => width === b[at]);

/**
 * Whether two lists of sections are in the same order.
 *
 * @param {Array} a A list.
 * @param {Array} b Another list.
 * @returns {boolean}
 */
const sameOrder = (a, b) => a.length === b.length && a.every((section, at) => section.id === b[at].id);

/**
 * Draw the page again as the server has it. What was on its way goes with the page, so it is never said to be done.
 */
const reload = () => {
    startPending('edit:reload');
    window.location.reload();
};

/**
 * Draw the page again, and say once it is drawn that what changed was kept.
 *
 * @param {string} message What to say.
 */
const reloadSaying = (message) => {
    window.sessionStorage.setItem(SAVED_KEY, message);
    reload();
};

/**
 * Where the focus is among the tools, to put it back once they are drawn again.
 *
 * @returns {string|null} A selector of the tool, or null when the focus is not on one.
 */
const focusedTool = () => {
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!active) {
        return null;
    }
    if (active.matches(RESIZE)) {
        return `${RESIZE}[data-section="${active.dataset.section}"][data-index="${active.dataset.index}"]`;
    }
    const holder = active.closest(`${TOOLS}, ${INSERT}`);
    if (!holder || !active.dataset.focus) {
        return null;
    }
    const place = holder.matches(TOOLS) ? `${TOOLS}[data-section="${holder.dataset.section}"]`
        : `${INSERT}[data-after="${holder.dataset.after}"]`;
    return `${place} [data-focus="${active.dataset.focus}"]`;
};

/**
 * Start the tools.
 *
 * @param {string} selector Where the server left what the tools need.
 */
export const init = (selector) => {
    holdTooltipsToPointer();
    const holder = document.querySelector(selector);
    if (!holder) {
        return;
    }
    const props = JSON.parse(holder.dataset.props);
    const {id, name, presets, limits, options} = props;
    const text = createText(props.strings);
    const rtl = document.dir === 'rtl';
    let sections = props.sections;
    let spares = props.spares;
    let busy = false;
    let dragging = null;
    let savedDesign = props.design;
    let design = props.design;
    let panel = null;
    let pendingFocus = null;
    let drawing = 0;

    installMenus();
    installSelectMenus();
    const message = window.sessionStorage.getItem(SAVED_KEY);
    if (message) {
        window.sessionStorage.removeItem(SAVED_KEY);
        addToast(message, {type: 'success'});
    }

    /**
     * The splits offered, as the items of a menu.
     *
     * @param {number[]} [current] The split in use, when the menu changes one.
     * @returns {Array<Object>}
     */
    const splitItems = (current) => presets.map((preset) => ({
        key: preset.join('-'),
        widths: preset,
        label: text(`preset_${preset.join('_')}`),
        active: current !== undefined && sameSplit(preset, current),
    }));

    /**
     * What the handle between a column and the next one says.
     *
     * @param {Object} section The section.
     * @param {number} column The column on its left.
     * @returns {Object}
     */
    const handleContext = (section, column) => {
        const left = section.widths[column];
        const right = section.widths[column + 1];
        return {
            section: section.id,
            index: column,
            label: text('resize_label', {left: column + 1, right: column + 2}),
            tabindex: busy ? -1 : 0,
            min: limits.width,
            max: left + right - limits.width,
            now: left,
            valuetext: text('resize_value', {left, right, grid: limits.grid}),
            left,
            right,
        };
    };

    /**
     * Give the handles between the columns of a section the values of their widths, as the section is now.
     *
     * @param {Object} section The section.
     */
    const showValues = (section) => {
        document.querySelectorAll(`${RESIZE}[data-section="${section.id}"]`).forEach((handle) => {
            const context = handleContext(section, Number(handle.dataset.index));
            handle.setAttribute('aria-valuemin', context.min);
            handle.setAttribute('aria-valuemax', context.max);
            handle.setAttribute('aria-valuenow', context.now);
            handle.setAttribute('aria-valuetext', context.valuetext);
            handle.querySelector(Selectors.edit.resizeValue).textContent = `${context.left} · ${context.right}`;
        });
    };

    /**
     * Draw the tools of every section, the lines under them and the handles between their columns, as the sections are now.
     * The focus goes back to the tool that had it, once it can take it.
     */
    const drawTools = async() => {
        const turn = ++drawing;
        pendingFocus = pendingFocus ?? focusedTool();
        const parts = await Promise.all(sections.map(async(section, index) => {
            const label = text('section_label', index + 1);
            const custom = !presets.some((preset) => sameSplit(preset, section.widths));
            const still = sections.length === 1;
            const [tools, insert, ...handles] = await Promise.all([
                Templates.renderForPromise('local_multidash/edit/section_tools', {
                    id: section.id,
                    name: label,
                    draglabel: text('action_section_drag', label),
                    handledisabled: busy || still,
                    dragging: dragging === section.id,
                    splitlabel: text('split_label', {section: label}),
                    splitdisabled: busy,
                    widths: section.widths,
                    splittext: custom ? section.widths.join(' · ') : text('action_columns'),
                    splittitle: text('split_title'),
                    pressable: true,
                    presets: splitItems(section.widths),
                    splithint: text('split_custom_help'),
                    keepgaps: Boolean(section.keepgaps),
                    keepgapslabel: text('section_keepgaps'),
                    keepgapshelplabel: text('core_helpprefix2', text('section_keepgaps')),
                    keepgapshelp: text('section_keepgaps_help'),
                    removelabel: text('action_section_remove', label),
                    removedisabled: busy || still,
                }),
                Templates.renderForPromise('local_multidash/edit/insert_section', {
                    label: spares.length === 0 ? text('insert_full') : text('action_section_add'),
                    buttonlabel: text('action_section_add'),
                    disabled: busy || spares.length === 0 || dragging !== null,
                    title: text('insert_title'),
                    pressable: false,
                    presets: splitItems(),
                }),
                ...section.widths.slice(0, -1).map((_, column) =>
                    Templates.renderForPromise('local_multidash/edit/resize_handle', handleContext(section, column))),
            ]);
            return {section, tools, insert, handles};
        }));
        if (turn !== drawing) {
            return;
        }
        closeMenu();
        document.querySelectorAll(`${TOOLS}, ${INSERT}`).forEach((place) => dropTooltips(place));
        document.querySelectorAll(RESIZE).forEach((handle) => handle.remove());
        spares.forEach((spare) => {
            document.querySelector(`${TOOLS}[data-section="${spare}"]`)?.replaceChildren();
            document.querySelector(`${INSERT}[data-after="${spare}"]`)?.replaceChildren();
        });
        parts.forEach(({section, tools, insert, handles}) => {
            const place = document.querySelector(`${TOOLS}[data-section="${section.id}"]`);
            if (place) {
                Templates.replaceNodeContents(place, tools.html, tools.js);
            }
            const below = document.querySelector(`${INSERT}[data-after="${section.id}"]`);
            if (below) {
                Templates.replaceNodeContents(below, insert.html, insert.js);
            }
            handles.forEach(({html, js}, column) => {
                const element = columnElement(section.id, column);
                if (element) {
                    Templates.appendNodeContents(element, html, js);
                }
            });
            showValues(section);
        });
        const target = pendingFocus ? document.querySelector(pendingFocus) : null;
        if (target && !target.disabled && target.tabIndex >= 0) {
            target.focus({preventScroll: true});
            pendingFocus = null;
        } else if (!target) {
            pendingFocus = null;
        }
    };

    /**
     * Draw the tools again.
     *
     * @returns {Promise<void>}
     */
    const redraw = () => whilePending('edit:draw', drawTools());

    /**
     * Show other widths of the columns of a section while its handle moves, without drawing the tools again.
     *
     * @param {string} sectionId The section.
     * @param {number[]} widths The widths.
     */
    const showWidths = (sectionId, widths) => {
        sections = sections.map((item) => (item.id === sectionId ? {...item, widths} : item));
        arrange(sections, spares, limits.columns, text);
        showValues(sections.find((item) => item.id === sectionId));
    };

    /**
     * Keep the sections, already shown on the page. When they cannot be kept, the page goes back to them as they were or, when
     * blocks were moved, is drawn again as the server has it.
     *
     * @param {Array} next The sections.
     * @param {Object} change What else changes: the spare sections, the sections before and whether blocks moved.
     * @returns {Promise<void>}
     */
    const keepSections = async(next, change) => {
        const before = change.before ?? sections;
        const sparesBefore = spares;
        sections = next;
        if (change.spares) {
            spares = change.spares;
        }
        arrange(sections, spares, limits.columns, text);
        busy = true;
        redraw();
        try {
            const kept = await saveSections(id, next.map((section) => ({id: section.id, widths: section.widths,
                keepgaps: Boolean(section.keepgaps)})));
            if (!sameOrder(kept, next)) {
                reload();
                return;
            }
            sections = kept;
        } catch (error) {
            if (change.blocks) {
                reload();
                return;
            }
            sections = before;
            spares = sparesBefore;
            addToast(text('error_save'), {type: 'danger'});
        }
        arrange(sections, spares, limits.columns, text);
        busy = false;
        redraw();
    };

    /**
     * Keep the sections, already shown on the page.
     *
     * @param {Array} next The sections.
     * @param {Object} [change] What else changes.
     * @returns {Promise<void>}
     */
    const keep = (next, change = {}) => whilePending('edit:sections', keepSections(next, change));

    /**
     * Split a section in other columns; the blocks of the columns that go move to the last one left.
     *
     * @param {number} index The section.
     * @param {number[]} widths Its new columns.
     */
    const split = (index, widths) => {
        const section = sections[index];
        let blocks = false;
        for (let column = widths.length; column < section.widths.length; column++) {
            blocks = moveBlocks(columnElement(section.id, column), columnElement(section.id, widths.length - 1)) || blocks;
        }
        keep(sections.map((item, at) => (at === index ? {...section, widths} : item)), {blocks});
    };

    /**
     * Add a section under another, made of the first spare section.
     *
     * @param {number} index The section above it.
     * @param {number[]} widths Its columns.
     */
    const insert = (index, widths) => {
        const [spare, ...rest] = spares;
        if (spare === undefined) {
            return;
        }
        const next = [...sections];
        next.splice(index + 1, 0, {id: spare, widths});
        pendingFocus = `${TOOLS}[data-section="${spare}"] [data-focus="split"]`;
        keep(next, {spares: rest});
    };

    /**
     * Remove a section; its blocks move to the first column of the section above it, or of the one below when it is the first.
     *
     * @param {number} index The section.
     */
    const remove = (index) => {
        const section = sections[index];
        const target = sections[index === 0 ? 1 : index - 1];
        let blocks = false;
        for (let column = 0; column < limits.columns; column++) {
            blocks = moveBlocks(columnElement(section.id, column), columnElement(target.id, 0)) || blocks;
        }
        pendingFocus = `${TOOLS}[data-section="${target.id}"] [data-focus="handle"]`;
        keep(sections.filter((_, at) => at !== index), {spares: [section.id, ...spares], blocks});
    };

    /**
     * Ask before removing a section that holds blocks.
     *
     * @param {number} index The section.
     */
    const confirmRemove = async(index) => {
        const modal = await ModalDeleteCancel.create({
            title: escape(text('remove_section_title', text('section_label', index + 1))),
            body: `<p class="mb-0">${escape(text(index === 0 ? 'remove_section_below' : 'remove_section_above'))}</p>`,
            buttons: {'delete': text('action_section_remove_confirm')},
            removeOnClose: true,
        });
        modal.getRoot().on(ModalEvents.delete, () => remove(index));
        modal.show();
    };

    /**
     * Start dragging a section by its handle. While it is dragged every section shows only its bar, so all of them fit the
     * window, and the new order is kept when it is let go.
     *
     * @param {string} sectionId The section.
     * @param {PointerEvent} event The pointer pressing the handle.
     */
    const drag = (sectionId, event) => {
        if (busy || event.button !== 0) {
            return;
        }
        event.preventDefault();
        const root = document.querySelector(Selectors.view.dashboard);
        startDrag({
            id: sectionId,
            ids: () => sections.map((section) => section.id),
            element: sectionElement,
            settle: false,
            onStart: () => {
                dragging = sectionId;
                root?.setAttribute('data-sorting', '1');
                document.body.classList.add('local-multidash-dragging');
                sectionElement(sectionId)?.querySelector(Selectors.edit.sectionHandle)
                    ?.setAttribute('data-dragging', '1');
                document.querySelectorAll(`${INSERT} [data-menu-toggle]`).forEach((button) => {
                    button.disabled = true;
                });
            },
            onMove: (ids) => {
                const byId = new Map(sections.map((section) => [section.id, section]));
                sections = ids.map((item) => byId.get(item));
                arrange(sections, spares, limits.columns, text);
            },
            onEnd: () => {
                dragging = null;
                root?.removeAttribute('data-sorting');
                document.body.classList.remove('local-multidash-dragging');
                sectionElement(sectionId)?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
                pendingFocus = `${TOOLS}[data-section="${sectionId}"] [data-focus="handle"]`;
            },
            onDrop: (before, after) => {
                if (before.join() === after.join()) {
                    redraw();
                    return;
                }
                const byId = new Map(sections.map((section) => [section.id, section]));
                const order = (ids) => ids.map((item) => byId.get(item));
                keep(order(after), {before: order(before)});
            },
        }, event);
    };

    /**
     * Start moving the handle between two columns.
     *
     * @param {HTMLElement} handle The handle.
     * @param {PointerEvent} event The pointer pressing it.
     */
    const resize = (handle, event) => {
        const row = handle.parentElement?.parentElement;
        const section = sections.find((item) => item.id === handle.dataset.section);
        if (busy || event.button !== 0 || !row || !section) {
            return;
        }
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        const index = Number(handle.dataset.index);
        const from = {x: event.clientX, widths: section.widths, unit: row.clientWidth / limits.grid};
        let last = from.widths;
        handle.dataset.dragging = '1';

        const move = (pointer) => {
            const delta = Math.round((pointer.clientX - from.x) / from.unit) * (rtl ? -1 : 1);
            const next = shift(from.widths, index, delta, limits.width);
            if (next[index] !== last[index]) {
                last = next;
                showWidths(section.id, next);
            }
        };
        const stop = (cancelled) => {
            handle.removeEventListener('pointermove', move);
            handle.removeEventListener('pointerup', up);
            handle.removeEventListener('pointercancel', cancel);
            delete handle.dataset.dragging;
            if (cancelled) {
                showWidths(section.id, from.widths);
            } else if (last[index] !== from.widths[index]) {
                // The sections already show the new widths: what goes back if they cannot be kept is the start.
                keep(sections.map((item) => (item.id === section.id ? {...item, widths: last} : item)),
                    {before: sections.map((item) => (item.id === section.id ? {...item, widths: from.widths} : item))});
            }
        };
        const up = () => stop(false);
        const cancel = () => stop(true);
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', cancel);
    };

    /**
     * Keep the design; when the theme draws part of it, draw the page again.
     */
    const keepDesign = async() => {
        panel?.setBusy(true);
        try {
            const kept = await saveDesign(id, design);
            if (kept.drawer !== savedDesign.drawer || kept.showtitle !== savedDesign.showtitle) {
                reloadSaying(text('toast_saved'));
                return;
            }
            savedDesign = kept;
            design = kept;
            drawDesign(design);
            panel?.close();
            panel = null;
            addToast(text('toast_saved'), {type: 'success'});
        } catch (error) {
            addToast(text('error_save'), {type: 'danger'});
            panel?.setBusy(false);
        }
    };

    /**
     * Open the Design panel.
     */
    const openPanel = async() => {
        if (panel) {
            return;
        }
        panel = {close: () => undefined, setBusy: () => undefined};
        panel = await openDesign({
            saved: savedDesign,
            design,
            options,
            percent: [limits.minpercent, limits.maxpercent],
            text,
            onChange: (next) => {
                design = next;
                drawDesign(design);
            },
            onCancel: () => {
                design = savedDesign;
                drawDesign(design);
                panel?.close();
                panel = null;
            },
            onSave: () => whilePending('edit:design', keepDesign()),
        });
    };

    // The icons are drawn by the server on the line of the title.
    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const button = target?.closest(Selectors.edit.pageAction);
        const action = button?.dataset.action;
        if (action === 'local_multidash-design') {
            whilePending('edit:panel', openPanel());
        } else if (action === 'local_multidash-details') {
            showModalForm({
                formClass: 'local_multidash\\form\\details_form',
                args: {id},
                title: text('action_details'),
                returnFocus: button,
            }, (saved) => {
                const description = document.querySelector(Selectors.view.description);
                if (saved.name !== name || !description) {
                    reloadSaying(text('toast_saved'));
                    return;
                }
                description.innerHTML = saved.description;
                addToast(text('toast_saved'), {type: 'success'});
            });
        } else if (action === 'local_multidash-audience') {
            const leave = button.dataset.leave;
            showModalForm({
                formClass: 'local_multidash\\form\\audience_form',
                args: {id},
                title: text('action_audience'),
                returnFocus: button,
            }, (saved) => {
                if (leave && !saved.nobody) {
                    window.location.href = leave;
                } else if (saved.nobody !== Boolean(document.querySelector(Selectors.view.nobody))) {
                    reloadSaying(text('toast_saved'));
                } else {
                    addToast(text('toast_saved'), {type: 'success'});
                }
            });
        }
        if (busy || !target) {
            return;
        }
        // The tools of the sections.
        const tool = target.closest(Selectors.edit.sectionTool);
        const place = tool?.closest(`${TOOLS}, ${INSERT}`);
        if (!tool || !place) {
            return;
        }
        if (place.matches(INSERT)) {
            const index = sections.findIndex((section) => section.id === place.dataset.after);
            if (index >= 0) {
                insert(index, tool.dataset.widths.split('-').map(Number));
            }
            return;
        }
        const index = sections.findIndex((section) => section.id === place.dataset.section);
        if (index < 0) {
            return;
        }
        if (tool.dataset.action === 'section-remove') {
            if (blockCount(sections[index].id) > 0) {
                confirmRemove(index);
            } else {
                remove(index);
            }
            return;
        }
        if (tool.dataset.action === 'section-keepgaps') {
            pendingFocus = `${TOOLS}[data-section="${sections[index].id}"] [data-focus="split"]`;
            keep(sections.map((item, at) => (at === index ? {...item, keepgaps: !item.keepgaps} : item)));
            return;
        }
        const widths = tool.dataset.widths.split('-').map(Number);
        if (!sameSplit(widths, sections[index].widths)) {
            pendingFocus = `${TOOLS}[data-section="${sections[index].id}"] [data-focus="split"]`;
            split(index, widths);
        }
    });

    document.addEventListener('pointerdown', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const handle = target?.closest(Selectors.edit.sectionHandle);
        const place = handle?.closest(TOOLS);
        if (handle && place && !handle.disabled) {
            drag(place.dataset.section, event);
            return;
        }
        const line = target?.closest(RESIZE);
        if (line) {
            resize(line, event);
        }
    });

    document.addEventListener('keydown', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (busy || !target) {
            return;
        }
        if (target.matches(Selectors.edit.sectionHandle)) {
            const direction = {ArrowUp: -1, ArrowDown: 1}[event.key] ?? 0;
            const sectionId = target.closest(TOOLS)?.dataset.section;
            const index = sections.findIndex((section) => section.id === sectionId);
            if (direction === 0 || index < 0) {
                return;
            }
            event.preventDefault();
            if (index + direction >= 0 && index + direction < sections.length) {
                pendingFocus = `${TOOLS}[data-section="${sectionId}"] [data-focus="handle"]`;
                keep(moved(sections, index, index + direction));
            }
        } else if (target.matches(RESIZE)) {
            const step = {ArrowLeft: -1, ArrowRight: 1}[event.key] ?? 0;
            const section = sections.find((item) => item.id === target.dataset.section);
            if (step === 0 || !section) {
                return;
            }
            event.preventDefault();
            const index = Number(target.dataset.index);
            const next = shift(section.widths, index, step * (rtl ? -1 : 1), limits.width);
            if (next[index] !== section.widths[index]) {
                const before = sections;
                showWidths(section.id, next);
                keep(sections, {before});
            }
        }
    });

    arrange(sections, spares, limits.columns, text);
    drawDesign(design);
    redraw();
};
