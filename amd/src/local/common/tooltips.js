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
 * The tooltips of a part of the page that is about to be drawn again. Drawing it again takes the jQuery handlers off the
 * elements it replaces, among them the ones Moodle waits on until a tooltip has finished showing or hiding; a tooltip caught
 * half way would leave Moodle waiting for ever and stay on the page with nothing under it.
 *
 * @module     local_multidash/local/common/tooltips
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import $ from 'jquery';

/**
 * Take away the tooltips of the elements inside a part of the page, saying each one has finished showing and is hidden.
 * Saying so when nothing waits on it changes nothing.
 *
 * @param {Element} root The part of the page.
 */
export const dropTooltips = (root) => {
    root.querySelectorAll('[aria-describedby]').forEach((element) => {
        element.getAttribute('aria-describedby').split(' ').forEach((id) => {
            const tip = document.getElementById(id);
            if (tip?.classList.contains('tooltip')) {
                tip.remove();
                $(element).trigger('shown.bs.tooltip').trigger('hidden.bs.tooltip');
            }
        });
    });
};

/**
 * Keep a tooltip from opening. Moodle already waits for it to be shown, as it heard it was about to be, so it is told that it
 * is done: its tests would wait for it for ever.
 *
 * @param {Event} event What Bootstrap says before it shows a tooltip, as jQuery gives it.
 */
export const keepClosed = (event) => {
    event.preventDefault();
    $(event.currentTarget).trigger('shown.bs.tooltip');
};

let held = false;

/**
 * Keep the tooltips of the plugin to the pointer and the keyboard. Bootstrap shows a tooltip on hover and on focus, and a click
 * leaves the focus on its button, so the tooltip stayed after the pointer had gone, even over the next button the pointer went
 * to; a panel or a dialog that gives the focus back to its button on closing opened it with the pointer elsewhere. A tooltip
 * now opens only under the pointer or where the keyboard brought the focus (:focus-visible). A click hides it, as on Moodle
 * 5.3, and the pointer leaving hides it too, unless the keyboard brought the focus there: then it stays while the focus does.
 */
export const holdTooltipsToPointer = () => {
    if (held) {
        return;
    }
    held = true;
    const own = (element) => element.closest('.lmd, [data-region="local_multidash-design"], .path-local-multidash .modal,'
        + ' .path-admin-local-multidash .modal');
    $(document).on('show.bs.tooltip', '[data-toggle="tooltip"]', (event) => {
        const element = event.currentTarget;
        if (own(element) && !element.matches(':hover') && !element.matches(':focus-visible')) {
            keepClosed(event);
        }
    });
    $(document).on('click mouseleave', '[data-toggle="tooltip"]', (event) => {
        const element = event.currentTarget;
        const typed = event.type === 'mouseleave' && element.matches(':focus-visible');
        if (own(element) && !typed && $(element).data('bs.tooltip')) {
            $(element).tooltip('hide');
        }
    });
};
