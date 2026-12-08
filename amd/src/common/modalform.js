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
 * A dynamic form of the plugin in a dialog of Moodle.
 *
 * @module     local_multidash/common/modalform
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import ModalForm from 'core_form/modalform';

/**
 * Open a form in a dialog; once it is saved, its answer is given to what asked for it.
 *
 * @param {Object} options The form, its arguments, the title, the label of its button and where the focus goes back to.
 * @param {string} options.formClass The class of the form, with its namespace.
 * @param {Object} options.args Its arguments.
 * @param {string} options.title The title of the dialog.
 * @param {string} [options.saveLabel] The label of the button that saves it.
 * @param {HTMLElement|null} [options.returnFocus] Where the focus goes back to.
 * @param {function(*)} onSaved What to do with the answer.
 * @returns {Promise<void>}
 */
export const showModalForm = (options, onSaved) => {
    const form = new ModalForm({
        formClass: options.formClass,
        args: options.args,
        modalConfig: {title: options.title, ...(options.saveLabel ? {buttons: {save: options.saveLabel}} : {})},
        returnFocus: options.returnFocus ?? null,
    });
    form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSaved(event.detail));
    return form.show();
};
