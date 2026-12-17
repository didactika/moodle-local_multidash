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
 * Importing dashboards in steps, as Moodle restores a backup. The first step is a form of Moodle with the file, which answers
 * with what importing it would do. The second step reviews it in a dialog: each dashboard with what it holds, whether it is
 * created and what will not come across as it was; the roles, cohorts and people of who can see them that this site does not
 * have, each replaced by another or left out; and, for the dashboards of the site, whether they are turned on at once. The third
 * step says what was created.
 *
 * @module     local_multidash/local/list/importer
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Modal from 'core/modal';
import ModalEvents from 'core/modal_events';
import Templates from 'core/templates';
import {showModalForm} from '../common/modalform';
import {whilePending} from '../common/pending';
import {escape} from '../common/text';
import Selectors from '../../selectors';

/** The steps of an import, as the dialog shows them. */
const STEPS = ['import_step_file', 'import_step_review', 'import_step_result'];

/**
 * Where the import is: the steps done, the one shown and the ones still to come, as the steps of the design system draw them.
 *
 * @param {number} current The step shown, from 0.
 * @param {function} text The texts of the page.
 * @returns {Object}
 */
const steps = (current, text) => ({
    stepslabel: text('import_steps'),
    steps: STEPS.map((step, index) => ({
        number: index + 1,
        label: text(step),
        done: index < current,
        current: index === current,
        next: index > current,
        last: index === STEPS.length - 1,
        donelabel: text('import_step_done'),
    })),
});

/**
 * The title of the dialog, with its icon.
 *
 * @param {function} text The texts of the page.
 * @returns {string} HTML.
 */
const title = (text) => `<span class="d-inline-flex align-items-center gap-2"><span class="icon-box text-success">${
    text('pix:i/import')}</span><span>${text('import_title')}</span></span>`;

/**
 * Review a file and create the dashboards chosen.
 *
 * @param {Object} upload The file, kept in a draft area, and what importing it would do.
 * @param {string} scope The list the dashboards go to.
 * @param {Object} handlers What the list does.
 * @param {function(number[], Object, boolean): Promise<string[]>} handlers.onImport Import with the choices made; resolves to the
 * names of the new dashboards, or rejects when it failed.
 * @param {function()} handlers.onAgain Choose another file.
 * @param {function()} handlers.onClose The dialog was closed.
 * @param {function} text The texts of the page.
 */
const review = async(upload, scope, handlers, text) => {
    const {plan} = upload;
    const targets = new Map(plan.targets.map((target) => [target.ref, target]));
    const uniqid = `lmd${Math.random().toString(36).slice(2, 8)}`;
    let included = plan.dashboards.map((dashboard) => dashboard.index);
    const replacements = {};
    let enable = false;
    let busy = false;

    const missing = plan.targets.filter((target) => !target.found);
    const body = await Templates.render('local_multidash/list/import_review', {
        uniqid,
        steps: steps(1, text),
        intro: text('import_review_intro', {file: upload.filename, count: plan.dashboards.length}),
        notes: plan.notes,
        dashboardslabel: text('import_dashboards'),
        audiencelabel: text('col_audience'),
        dashboards: plan.dashboards.map((dashboard) => ({
            ...dashboard,
            contents: text('import_contents', {
                sections: text(dashboard.sections === 1 ? 'layout_sections_one' : 'layout_sections_many', dashboard.sections),
                blocks: text(dashboard.blocks === 1 ? 'import_blocks_one' : 'import_blocks_many', dashboard.blocks),
            }),
            hasaudience: dashboard.audience.length > 0,
            audience: dashboard.audience.map((ref) => targets.get(ref)).filter(Boolean).map((target) => ({
                ref: target.ref,
                label: target.type === 'all' ? target.label : `${target.typelabel}: ${target.label}`,
                tone: target.found ? 'success' : 'warning',
            })),
            haswarnings: dashboard.warnings.length > 0,
        })),
        hasmissing: missing.length > 0,
        missinglabel: text('import_missing'),
        missinghint: text('import_missing_hint'),
        missing: missing.map((target) => ({
            ...target,
            skiplabel: text('import_skip'),
            choices: target.choices.map((choice) => ({id: choice.id, label: text('import_replace', choice.label)})),
        })),
        matchedlabel: '',
        site: scope === 'site',
        enablelabel: text('import_enable'),
    });
    const footer = await Templates.render('local_multidash/list/import_footer', {
        cancellabel: text('core_cancel'),
        againlabel: text('import_again'),
        confirmlabel: text('import_confirm', included.length),
    });
    const modal = await Modal.create({title: title(text), body, footer, large: true, removeOnClose: true});
    const root = modal.getRoot()[0];
    root.classList.add('lmd');

    /**
     * Show only the targets of the dashboards that are created, and say how many this site has.
     */
    const update = () => {
        const used = new Set(plan.dashboards.filter((dashboard) => included.includes(dashboard.index))
            .flatMap((dashboard) => dashboard.audience));
        let shown = 0;
        root.querySelectorAll(Selectors.importer.missing).forEach((line) => {
            line.hidden = !used.has(Number(line.dataset.ref));
            shown += line.hidden ? 0 : 1;
        });
        const block = root.querySelector(Selectors.importer.missingBlock);
        if (block) {
            block.hidden = shown === 0;
        }
        const matched = plan.targets.filter((target) => target.type !== 'all' && target.found && used.has(target.ref)).length;
        const line = root.querySelector(Selectors.importer.matched);
        line.hidden = matched === 0;
        line.querySelector(Selectors.importer.matchedText).textContent = text('import_matched', matched);
        root.querySelectorAll(Selectors.importer.dashboards).forEach((item) => {
            item.classList.toggle('opacity-75', !included.includes(Number(item.dataset.index)));
        });
        const confirm = root.querySelector(Selectors.importer.confirm);
        if (confirm) {
            confirm.textContent = text('import_confirm', included.length);
            confirm.disabled = busy || included.length === 0;
        }
        root.querySelector(Selectors.importer.again)?.toggleAttribute('disabled', busy);
    };

    /**
     * Create the dashboards chosen and show what was created.
     */
    const submit = async() => {
        busy = true;
        update();
        try {
            const created = await handlers.onImport(included, replacements, enable);
            modal.setBody(Templates.render('local_multidash/list/import_result', {
                steps: steps(2, text),
                done: text('import_done', created.length),
                created,
                disabled: scope === 'site' && !enable ? text('import_done_disabled') : '',
            }));
            modal.setFooter(`<button type="button" class="btn btn-secondary" data-action="hide">${
                text('core_closebuttontitle')}</button>`);
        } catch (error) {
            // The list says it failed; the review stays as it was, to be tried again.
            busy = false;
            update();
        }
    };

    root.addEventListener('change', (event) => {
        const target = event.target;
        if (target.matches(Selectors.importer.include)) {
            const index = Number(target.value);
            included = target.checked ? [...included, index].sort((a, b) => a - b) : included.filter((item) => item !== index);
            update();
        } else if (target.matches(Selectors.importer.replace)) {
            replacements[Number(target.dataset.ref)] = Number(target.value);
        } else if (target.matches(Selectors.importer.enable)) {
            enable = target.checked;
        }
    });
    root.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (button?.dataset.action === 'confirm-import') {
            whilePending('import:create', submit());
        } else if (button?.dataset.action === 'again') {
            modal.destroy();
            handlers.onAgain();
        }
    });
    modal.getRoot().on(ModalEvents.hidden, () => handlers.onClose());
    modal.show();
    update();
};

/**
 * Start an import: the form with the file and, once it is read, its review.
 *
 * @param {string} scope The list the dashboards go to.
 * @param {HTMLElement} button The button that started it, where the focus goes back to.
 * @param {function(number, number[], Object, boolean): Promise<string[]>} onImport Import a file with the choices made.
 * @param {function} text The texts of the page.
 */
export const startImport = (scope, button, onImport, text) => {
    const chooseFile = async() => showModalForm({
        formClass: 'local_multidash\\form\\import_form',
        args: {scope},
        title: title(text),
        // The steps and what to do, across the dialog as in the review, over the field of the file.
        lead: await Templates.render('local_multidash/list/import_steps', steps(0, text))
            + `<p class="text-muted">${escape(text('import_hint'))}</p>`,
        saveLabel: text('import_read'),
        returnFocus: button,
    }, (upload) => whilePending('import:review', review(upload, scope, {
        onImport: (include, replacements, enable) => onImport(upload.draftid, include, replacements, enable),
        onAgain: chooseFile,
        onClose: () => button.focus(),
    }, text)));
    whilePending('import:form', chooseFile());
};
