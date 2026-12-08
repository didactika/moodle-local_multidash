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
 * The texts of a page: the strings the server sent, looked up by name with their values in place, and the icons it drew.
 *
 * @module     local_multidash/common/text
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * A function that looks a text of the page up. A value replaces {n}; an object replaces each of its names.
 *
 * @param {Object<string, string>} strings The strings, by name.
 * @returns {function(string, (string|number|Object)=): string}
 */
export const createText = (strings) => (name, value = '') => {
    const text = strings[name] ?? '';
    if (value !== null && typeof value === 'object') {
        return Object.keys(value).reduce((result, key) => result.split(`{${key}}`).join(String(value[key])), text);
    }
    return text.replace('{n}', String(value));
};

/**
 * Escape a text to write it inside HTML.
 *
 * @param {string} value The text.
 * @returns {string}
 */
export const escape = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
