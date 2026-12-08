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
 * The tooltips of a part of the page that is about to be drawn again. A tooltip whose element goes away would stay on the page
 * with nothing under it and, when it was fading out, never say it is hidden, which leaves Moodle waiting for it.
 *
 * @module     local_multidash/common/tooltips
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import $ from 'jquery';

/**
 * Take away the tooltips of the elements inside a part of the page, saying each one is hidden.
 *
 * @param {Element} root The part of the page.
 */
export const dropTooltips = (root) => {
    root.querySelectorAll('[aria-describedby]').forEach((element) => {
        element.getAttribute('aria-describedby').split(' ').forEach((id) => {
            const tip = document.getElementById(id);
            if (tip?.classList.contains('tooltip')) {
                tip.remove();
                $(element).trigger('hidden.bs.tooltip');
            }
        });
    });
};
