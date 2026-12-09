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
    /** The element that gets the focus back when the dialog closes. */
    returnFocus?: HTMLElement | null;
}

interface ModalForm {
    events: {FORM_SUBMITTED: string};
    addEventListener(name: string, listener: (event: CustomEvent) => void): void;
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
export const showModalForm = async<T>(options: ModalFormOptions, onSaved: (result: T) => void): Promise<void> => {
    const module = await requireAsync<ModalFormClass | {default: ModalFormClass}>('core_form/modalform');
    const ModalFormType = 'default' in module ? module.default : module;
    const form = new ModalFormType({
        formClass: options.formClass,
        args: options.args,
        modalConfig: {title: options.title, ...(options.saveLabel ? {buttons: {save: options.saveLabel}} : {})},
        returnFocus: options.returnFocus ?? null,
    });
    form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSaved(event.detail as T));
    await form.show();
};
