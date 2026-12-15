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

/** A custom colour: # and six hexadecimal digits. */
const CUSTOM = /^#[0-9a-f]{6}$/i;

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
 * Whether an accent is a custom colour.
 *
 * @param {string} accent The accent.
 * @returns {boolean}
 */
export const isCustom = (accent) => CUSTOM.test(accent);

/**
 * The colour of an accent as a value of CSS: the colour of Bootstrap by its name, the custom property of a colour of the theme
 * or the custom colour.
 *
 * @param {string} accent The accent.
 * @returns {string}
 */
export const accentValue = (accent) => {
    const variable = variableOf(accent);
    if (variable) {
        return `var(${variable})`;
    }
    return isCustom(accent) ? accent.toLowerCase() : `var(--bs-${accent}, var(--${accent}))`;
};

/**
 * What a colour of the theme is called: the name in the language of the person of a colour every theme of Bootstrap has, such
 * as --gray or --bs-teal, followed by its shade for one such as --bs-gray-500 or --mds-color-teal-400, and otherwise the name
 * the theme gave it, with a capital.
 *
 * @param {string} name The custom property.
 * @param {function(string): string} text The texts of the plugin, empty for one it has not.
 * @returns {string}
 */
export const colourLabel = (name, text) => {
    const bare = name.replace(/^--(bs-|mds-color-)?/, '');
    const known = (key) => /^[a-z0-9]+$/.test(key) ? text(`themecolour_${key}`) || text(`accent_${key}`) : '';
    const whole = known(bare.replace(/-/g, ''));
    if (whole) {
        return whole;
    }
    const shade = bare.match(/^([a-z]+)-(\d+)$/);
    const hue = shade ? known(shade[1]) : '';
    if (shade && hue) {
        return `${hue} ${shade[2]}`;
    }
    const words = bare.replace(/-/g, ' ').trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * The names of the colours of a palette: those of Bootstrap and those a theme adds to them, such as --teal, --bs-teal or
 * --bs-gray-500, and the palette of Moodle, such as --mds-color-teal-400. The other custom properties holding a colour are for
 * a state or a part of the page, such as --bs-danger-border-subtle or --mds-bg-interactive-danger-hover, belong to another
 * plugin or mark the kinds of activity, such as --activitycontent, and are not offered.
 */
const PALETTE = /^--(?:(?:bs-)?(?!activity)[a-z]+(?:-dark|-\d{2,3})?|mds-color-[a-z]+-\d{2,3})$/;

/** The least contrast with white a colour needs to be offered: a lighter one would not show on the page. */
const MIN_CONTRAST = 1.5;

/** A colour as the browser draws it: rgb() or rgba(), with its numbers. */
const DRAWN = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/;

/**
 * The contrast with white of a colour as the browser draws it, laid on white when it can be seen through.
 *
 * @param {string} drawn The colour, as rgb() or rgba().
 * @returns {number} From 1, white, to 21, black; 21 for a colour written in another way, so it is kept.
 */
const contrastWithWhite = (drawn) => {
    const match = drawn.match(DRAWN);
    if (!match) {
        return 21;
    }
    const alpha = match[4] === undefined ? 1 : Number(match[4]) / (match[5] ? 100 : 1);
    const [red, green, blue] = match.slice(1, 4).map((channel) => {
        const value = (Number(channel) * alpha + 255 * (1 - alpha)) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 1.05 / (0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05);
};

/**
 * The colours of the theme worth offering under the colours of Bootstrap: those of a palette, each once, under its first name,
 * none that is one of the colours of Bootstrap again and none too light to show on the page. The chosen colour is always
 * offered.
 *
 * @param {Array<{name: string, value: string}>} colours The colours of the theme.
 * @param {string[]} accents The colours of Bootstrap offered above, such as primary.
 * @param {string|null} chosen The custom property chosen, if any.
 * @returns {Array<{name: string, value: string}>}
 */
export const offeredColours = (colours, accents, chosen) => {
    // The colours are compared as the browser draws them, in the scope of the plugin, where the colours of Bootstrap are set.
    const holder = document.createElement('div');
    holder.className = 'lmd';
    holder.hidden = true;
    const probe = document.createElement('span');
    const tiles = accents.map((accent) => {
        const tile = document.createElement('span');
        tile.className = `text-bg-${accent}`;
        return tile;
    });
    holder.append(probe, ...tiles);
    document.body.append(holder);
    const seen = new Set(tiles.map((tile) => window.getComputedStyle(tile).backgroundColor));
    const offered = colours.filter(({name}) => name === chosen || PALETTE.test(name)).filter(({name, value}) => {
        probe.style.color = '';
        probe.style.color = value;
        const drawn = window.getComputedStyle(probe).color;
        const keep = name === chosen || (!seen.has(drawn) && contrastWithWhite(drawn) >= MIN_CONTRAST);
        seen.add(drawn);
        return keep;
    });
    holder.remove();
    return offered;
};

/**
 * A colour as the browser draws it in the scope of the plugin, where the colours of Bootstrap are set.
 *
 * @param {string} value The colour, as CSS writes it.
 * @returns {string} The colour, as rgb() or rgba().
 */
const drawnColour = (value) => {
    const holder = document.createElement('div');
    holder.className = 'lmd';
    holder.hidden = true;
    const probe = document.createElement('span');
    probe.style.color = value;
    holder.append(probe);
    document.body.append(holder);
    const colour = window.getComputedStyle(probe).color;
    holder.remove();
    return colour;
};

/**
 * A colour as # and six hexadecimal digits, as a field of colour takes it.
 *
 * @param {string} value The colour, as CSS writes it.
 * @returns {string} The colour, or black when the browser draws it in another way.
 */
export const hexOf = (value) => {
    const match = drawnColour(value).match(DRAWN);
    if (!match) {
        return '#000000';
    }
    return '#' + match.slice(1, 4).map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0')).join('');
};

/**
 * The colour of the check over a colour: white over a dark one and black over a light one, so it shows on both.
 *
 * @param {string} value The colour, as CSS writes it.
 * @returns {string}
 */
export const inkOn = (value) => contrastWithWhite(drawnColour(value)) >= 3 ? '#fff' : '#000';
