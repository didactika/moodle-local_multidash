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
 * The colours the theme of the site declares: every custom property of the root of the page whose value is a colour, read from
 * the style sheets the page loaded, to choose one of them as the colour of a dashboard.
 *
 * @module     local_multidash/edit/themecolours
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** How an accent that is a colour of the theme starts: var:--name. */
export const VARIABLE_PREFIX = 'var:';

/** A selector of the root of the page, where the theme declares its colours. */
const ROOT_SELECTOR = /(^|[\s,>+~(])(:root|html|body)(?![\w-])/;

/** The name of a custom property. */
const VARIABLE = /^--[A-Za-z0-9_-]{1,64}$/;

/** The values that are not a colour of their own. */
const KEYWORDS = /^(inherit|initial|unset|revert|revert-layer|transparent|currentcolor)$/i;

/**
 * Gather the custom properties declared on the root in a list of rules, and in the rules they group.
 *
 * @param {CSSRuleList} rules The rules.
 * @param {Set<string>} names Where the names go.
 */
const collect = (rules, names) => {
    for (const rule of Array.from(rules)) {
        if (rule.selectorText === undefined) {
            if (rule.cssRules) {
                collect(rule.cssRules, names);
            }
            continue;
        }
        if (!ROOT_SELECTOR.test(rule.selectorText)) {
            continue;
        }
        for (const property of Array.from(rule.style)) {
            if (VARIABLE.test(property)) {
                names.add(property);
            }
        }
    }
};

/** @type {Array<{name: string, value: string}>|null} The colours, read once. */
let catalogue = null;

/**
 * Every colour the theme declares, by name.
 *
 * @returns {Array<{name: string, value: string}>}
 */
export const themeColours = () => {
    if (catalogue === null) {
        const names = new Set();
        for (const sheet of Array.from(document.styleSheets)) {
            try {
                collect(sheet.cssRules, names);
            } catch (error) {
                // A style sheet of another site cannot be read.
                continue;
            }
        }
        const style = window.getComputedStyle(document.documentElement);
        catalogue = [...names].sort()
            .map((name) => ({name, value: style.getPropertyValue(name).trim()}))
            .filter(({value}) => value !== '' && !KEYWORDS.test(value) && window.CSS.supports('color', value));
    }
    return catalogue;
};

/**
 * The colours whose name or value has every word searched.
 *
 * @param {Array<{name: string, value: string}>} colours The colours.
 * @param {string} query The search.
 * @returns {Array<{name: string, value: string}>}
 */
export const searchColours = (colours, query) => {
    const words = query.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    return colours.filter(({name, value}) => {
        const haystack = `${name.replace(/-/g, ' ')} ${value}`.toLowerCase();
        return words.every((word) => haystack.includes(word));
    });
};

/**
 * The custom property of an accent that is a colour of the theme.
 *
 * @param {string} accent The accent.
 * @returns {string|null}
 */
export const variableOf = (accent) => {
    const name = accent.startsWith(VARIABLE_PREFIX) ? accent.slice(VARIABLE_PREFIX.length) : '';
    return VARIABLE.test(name) ? name : null;
};

/**
 * What a colour of the theme is called, from its name.
 *
 * @param {string} name The custom property.
 * @returns {string}
 */
export const colourLabel = (name) => name.replace(/^--(bs-)?/, '').replace(/-/g, ' ');
