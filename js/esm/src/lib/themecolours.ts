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
    /** What people call it, in their language. */
    label?: string;
}

/** What a colour kept by its custom property starts with. */
export const VARIABLE_PREFIX = 'var:';

/** A custom colour: # and six hexadecimal digits. */
const CUSTOM = /^#[0-9a-f]{6}$/i;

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
 * Whether a kept colour is a custom colour.
 *
 * @param accent The colour kept.
 * @returns Whether it is.
 */
export const isCustom = (accent: string): boolean => CUSTOM.test(accent);

/**
 * A kept colour as a value of CSS: the colour of Bootstrap by its name, the custom property of a colour of the theme or the
 * custom colour.
 *
 * @param accent The colour kept.
 * @returns The value of CSS.
 */
export const accentValue = (accent: string): string => {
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
 * @param name The custom property.
 * @param text The texts of the plugin, empty for one it has not.
 * @returns The name.
 */
export const colourLabel = (name: string, text: (key: string) => string): string => {
    const bare = name.replace(/^--(bs-|mds-color-)?/, '');
    const known = (key: string): string => /^[a-z0-9]+$/.test(key) ? text(`themecolour_${key}`) || text(`accent_${key}`) : '';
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
 * @param drawn The colour, as rgb() or rgba().
 * @returns From 1, white, to 21, black; 21 for a colour written in another way, so it is kept.
 */
const contrastWithWhite = (drawn: string): number => {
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
 * @param colours The colours of the theme.
 * @param accents The colours of Bootstrap offered above, such as primary.
 * @param chosen The custom property chosen, if any.
 * @returns The colours to offer.
 */
export const offeredColours = (colours: ThemeColour[], accents: string[], chosen: string | null): ThemeColour[] => {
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
 * @param value The colour, as CSS writes it.
 * @returns The colour, as rgb() or rgba().
 */
const drawnColour = (value: string): string => {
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
 * @param value The colour, as CSS writes it.
 * @returns The colour, or black when the browser draws it in another way.
 */
export const hexOf = (value: string): string => {
    const match = drawnColour(value).match(DRAWN);
    if (!match) {
        return '#000000';
    }
    return '#' + match.slice(1, 4).map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0')).join('');
};

/**
 * The colour of the check over a colour: white over a dark one and black over a light one, so it shows on both.
 *
 * @param value The colour, as CSS writes it.
 * @returns The colour of the check.
 */
export const inkOn = (value: string): string => contrastWithWhite(drawnColour(value)) >= 3 ? '#fff' : '#000';
