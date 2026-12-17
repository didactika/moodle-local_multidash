/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Typed adapter for the forms of Moodle shown in a dialog, which have no native ESM module yet: the form is drawn and checked
 * by the server, and what it answers once saved is given back.
 *
 * @module     local_multidash/engine/modalform
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {requireAsync} from '@moodle/lms/core/amd';
import {whilePending} from './pending';

/** What the dialog of a form needs. */
export interface ModalFormOptions {
    /** The class of the form, a dynamic form of the plugin. */
    formClass: string;
    /** What the form is given. */
    args: Record<string, string | number>;
    /** The title of the dialog. */
    title: string;
    /** The text of the button that saves it. */
    saveLabel?: string;
    /**
     * Fill what goes above the form, such as the steps of an import. It is drawn again each time the form is, as when the
     * server finds an error in it.
     */
    lead?: (container: HTMLElement) => void;
    /** The element that gets the focus back when the dialog closes. */
    returnFocus?: HTMLElement | null;
}

/** The root of a dialog of Moodle, as jQuery gives it. */
interface ModalRoot {
    0: HTMLElement;
    on(name: string, listener: () => void): void;
}

interface ModalForm {
    events: {FORM_SUBMITTED: string; LOADED: string};
    modal: {getRoot(): ModalRoot};
    addEventListener(name: string, listener: (event: CustomEvent) => void, options?: {once?: boolean}): void;
    show(): Promise<void>;
}

interface ModalFormClass {
    new(config: {
        formClass: string;
        args: Record<string, string | number>;
        modalConfig: {title: string; buttons?: Record<string, string>};
        returnFocus?: HTMLElement | null;
    }): ModalForm;
}

/**
 * Show a form in a dialog.
 *
 * @param options The form, what it is given, the title of the dialog and where the focus goes back.
 * @param onSaved What to do with what the server answers once the form is saved.
 * @returns Resolves when the dialog is shown.
 */
export const showModalForm = <T>(options: ModalFormOptions, onSaved: (result: T) => void): Promise<void> =>
    whilePending('form:show', async() => {
        const module = await requireAsync<ModalFormClass | {default: ModalFormClass}>('core_form/modalform');
        const ModalFormType = 'default' in module ? module.default : module;
        const form = new ModalFormType({
            formClass: options.formClass,
            args: options.args,
            modalConfig: {title: options.title, ...(options.saveLabel ? {buttons: {save: options.saveLabel}} : {})},
            returnFocus: options.returnFocus ?? null,
        });
        const {lead} = options;
        if (lead) {
            const events = await requireAsync<{bodyRendered: string} | {default: {bodyRendered: string}}>('core/modal_events');
            const {bodyRendered} = 'default' in events ? events.default : events;
            form.addEventListener(form.events.LOADED, () => {
                const root = form.modal.getRoot();
                root.on(bodyRendered, () => {
                    const body = root[0].querySelector('.modal-body');
                    if (body && !body.querySelector(':scope > [data-region="lead"]')) {
                        const container = document.createElement('div');
                        container.dataset.region = 'lead';
                        body.prepend(container);
                        lead(container);
                    }
                });
            }, {once: true});
        }
        form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSaved(event.detail as T));
        await form.show();
    });
