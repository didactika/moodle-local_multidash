/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The colours the theme of the site declares as custom properties on the root of the page, read from its stylesheets, so a
 * theme that adds its own colours offers them too. A colour chosen among them is kept as var: and the name of its property.
 *
 * @module     local_multidash/lib/themecolours
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** A colour of the theme. */
export interface ThemeColour {
    /** The custom property, such as --bs-teal. */
    name: string;
    /** Its value, as the page computes it. */
    value: string;
}

/** What a colour kept by its custom property starts with. */
export const VARIABLE_PREFIX = 'var:';

const ROOT_SELECTOR = /(^|[\s,>+~(])(:root|html|body)(?![\w-])/;
const VARIABLE = /^--[A-Za-z0-9_-]{1,64}$/;
const KEYWORDS = /^(inherit|initial|unset|revert|revert-layer|transparent|currentcolor)$/i;

/**
 * Add the custom properties a list of rules declares on the root of the page, following media, supports and layer blocks.
 *
 * @param rules Rules of a stylesheet.
 * @param names Names found so far.
 */
const collect = (rules: CSSRuleList, names: Set<string>): void => {
    for (const rule of Array.from(rules)) {
        const styled = rule as CSSStyleRule;
        if (styled.selectorText === undefined) {
            const grouping = rule as CSSGroupingRule;
            if (grouping.cssRules) {
                collect(grouping.cssRules, names);
            }
            continue;
        }
        if (!ROOT_SELECTOR.test(styled.selectorText)) {
            continue;
        }
        for (const property of Array.from(styled.style)) {
            if (VARIABLE.test(property)) {
                names.add(property);
            }
        }
    }
};

let catalogue: ThemeColour[] | null = null;

/**
 * The colours the theme of this page declares, read once: every custom property on the root of the page whose value is a
 * colour. Stylesheets the browser does not let a script read are skipped.
 *
 * @returns The colours, sorted by name.
 */
export const themeColours = (): ThemeColour[] => {
    if (catalogue === null) {
        const names = new Set<string>();
        for (const sheet of Array.from(document.styleSheets)) {
            try {
                collect(sheet.cssRules, names);
            } catch {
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
 * The colours whose name or value has every word typed, ignoring case and the dashes of the name.
 *
 * @param colours The colours.
 * @param query What was typed.
 * @returns The colours that match.
 */
export const searchColours = (colours: ThemeColour[], query: string): ThemeColour[] => {
    const words = query.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean);
    return colours.filter(({name, value}) => {
        const haystack = `${name.replace(/-/g, ' ')} ${value}`.toLowerCase();
        return words.every((word) => haystack.includes(word));
    });
};

/**
 * The custom property a kept colour points to.
 *
 * @param accent The colour kept.
 * @returns The property, or null for a colour of Bootstrap kept by its name.
 */
export const variableOf = (accent: string): string | null => {
    const name = accent.startsWith(VARIABLE_PREFIX) ? accent.slice(VARIABLE_PREFIX.length) : '';
    return VARIABLE.test(name) ? name : null;
};

/**
 * What people call a colour of the theme: the name of its property without the dashes.
 *
 * @param name The custom property.
 * @returns The name.
 */
export const colourLabel = (name: string): string => name.replace(/^--(bs-)?/, '').replace(/-/g, ' ');
