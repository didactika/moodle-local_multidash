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
 * The Design panel of a dashboard: a panel at the side of the page, which leaves the dashboard in sight, where every choice is a
 * tile, a switch or a colour, and the dashboard shows it at once. Cancel puts the dashboard back as it was; Save keeps it. The
 * title and the block drawer are drawn by the theme, so they change once the design is saved. On a wide screen the page makes room
 * for the panel, as it does for the drawers of Moodle, so the whole dashboard stays in sight while it is designed.
 *
 * The width can be a share of the page chosen with a slider. The colours are in one group: first a custom colour chosen with the
 * picker of the browser, then the colours of Bootstrap, then every other colour the theme of the site declares, leaving out the
 * colours of Bootstrap again and the ones too light to see.
 *
 * @module     local_multidash/edit/design
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Templates from 'core/templates';
import {VARIABLE_PREFIX, accentValue, colourLabel, hexOf, inkOn, isCustom, offeredColours, themeColours, variableOf}
    from './themecolours';

/** A width that is a share of the page, in percent. */
const SHARE = /^\d+$/;

/**
 * The tiles of a property, with the one chosen.
 *
 * @param {Array<{value: string, label: string}>} options The values.
 * @param {string} value The value chosen.
 * @returns {Array<Object>}
 */
const tiles = (options, value) => options.map((option) => ({
    value: option.value,
    label: option.label,
    active: option.value === value,
}));

/**
 * Open the panel.
 *
 * @param {Object} config What the panel needs.
 * @param {Object} config.saved The design as it is kept.
 * @param {Object} config.design The design being chosen.
 * @param {Object} config.options The values of each property.
 * @param {number[]} config.percent The narrowest and the widest share of the page a dashboard can take.
 * @param {function} config.text The texts of the page.
 * @param {function(Object)} config.onChange A choice was made.
 * @param {function()} config.onCancel The panel is closed without saving.
 * @param {function()} config.onSave Save is pressed.
 * @returns {Promise<{close: function(), setBusy: function(boolean)}>} The panel.
 */
export const openDesign = async({saved, design, options, percent, text, onChange, onCancel, onSave}) => {
    let current = {...design};
    let busy = false;
    let lastShare = SHARE.test(current.width) ? Number(current.width) : 80;
    const chosen = variableOf(current.accent);
    const colours = offeredColours(themeColours(), options.accent.map(({value}) => value), chosen)
        .map((colour) => ({...colour, label: colourLabel(colour.name, text)}));
    // The custom colour starts from the colour chosen, so the picker opens on it.
    let custom = hexOf(accentValue(current.accent));
    const shared = SHARE.test(current.width);

    const {html, js} = await Templates.renderForPromise('local_multidash/edit/design_panel', {
        uniqid: `lmd${Math.random().toString(36).slice(2, 8)}`,
        title: text('design_title'),
        closelabel: text('core_closebuttontitle'),
        onsave: text('design_onsave'),
        header: text('design_header'),
        showtitle: current.showtitle,
        showtitlelabel: text('design_showtitle'),
        showdescription: current.showdescription,
        showdescriptionlabel: text('design_showdescription'),
        showdescriptionhint: text('design_showdescription_help'),
        page: text('design_page'),
        widths: tiles(options.width, shared ? 'custom' : current.width),
        shared,
        sharelabel: text('design_width_share', lastShare),
        share: lastShare,
        minpercent: percent[0],
        maxpercent: percent[1],
        drawer: current.drawer,
        drawerlabel: text('design_drawer'),
        drawerhint: text('design_drawer_help'),
        blocks: text('design_blocks'),
        blockshint: text('design_blocks_help'),
        surfaces: tiles(options.surface, current.surface),
        spacing: text('design_spacing'),
        densities: tiles(options.density, current.density),
        colour: text('design_colour'),
        colourhint: text('design_colour_help'),
        accents: tiles(options.accent, current.accent),
        custom: {label: text('design_colour_custom'), value: custom, ink: inkOn(custom), active: isCustom(current.accent)},
        colours: colours.map(({name, label}) => ({name, label, ink: inkOn(`var(${name})`), active: name === chosen})),
        cancellabel: text('core_cancel'),
        savelabel: text('core_savechanges'),
    });

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const wrapper = document.createElement('div');
    document.body.appendChild(wrapper);
    Templates.replaceNodeContents(wrapper, html, js);
    const panel = wrapper.querySelector('[data-region="local_multidash-design"]');
    // The panel opens under the navigation bar of the theme, as the drawers of Moodle do.
    const top = Math.max(0, document.querySelector('.navbar.fixed-top')?.getBoundingClientRect().bottom ?? 0);
    panel.style.top = `${top}px`;
    panel.style.height = `calc(100% - ${top}px)`;
    document.body.classList.add('lmd-design-open');

    /**
     * Show the choices made: the tiles, the share of the page, the notes of what changes on saving and the colours.
     */
    const refresh = () => {
        const isShare = SHARE.test(current.width);
        panel.querySelectorAll('[data-action="design-tile"]').forEach((tile) => {
            const value = tile.dataset.key === 'width' && isShare ? 'custom' : current[tile.dataset.key];
            const active = tile.dataset.value === value;
            tile.classList.toggle('active', active);
            tile.setAttribute('aria-pressed', String(active));
        });
        const share = panel.querySelector('[data-region="local_multidash-share"]');
        share.hidden = !isShare;
        if (isShare) {
            const label = share.querySelector('[data-region="local_multidash-share-label"]');
            label.textContent = text('design_width_share', current.width);
            share.querySelector('input').value = current.width;
        }
        panel.querySelectorAll('[data-note]').forEach((note) => {
            note.hidden = current[note.dataset.note] === saved[note.dataset.note];
        });
        const variable = variableOf(current.accent);
        const chosenSwatch = {
            'design-accent': (swatch) => swatch.dataset.value === current.accent,
            'design-colour': (swatch) => swatch.dataset.value === variable,
            'design-custom': () => isCustom(current.accent),
        };
        panel.querySelectorAll('[data-region="local_multidash-swatch"]').forEach((swatch) => {
            const active = chosenSwatch[swatch.dataset.action](swatch);
            swatch.setAttribute('aria-pressed', String(active));
            swatch.querySelector('[data-region="local_multidash-swatch-check"]').hidden = !active;
        });
        // The custom colour shows the colour once it is chosen, and every hue until then.
        const customSwatch = panel.querySelector('[data-action="design-custom"]');
        customSwatch.style.backgroundColor = isCustom(current.accent) ? custom : '';
        customSwatch.style.color = inkOn(custom);
        const changed = Object.keys(current).some((key) => current[key] !== saved[key]);
        panel.querySelector('[data-action="design-save"]').disabled = busy || !changed;
    };

    /**
     * Choose a value of a property.
     *
     * @param {string} key The property.
     * @param {*} value Its value.
     */
    const set = (key, value) => {
        current = {...current, [key]: value};
        onChange(current);
        refresh();
    };

    panel.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        const action = button?.dataset.action;
        if (action === 'design-cancel') {
            onCancel();
        } else if (action === 'design-save') {
            onSave();
        } else if (action === 'design-tile') {
            const {key, value} = button.dataset;
            set(key, key === 'width' && value === 'custom' ? String(lastShare) : value);
        } else if (action === 'design-accent') {
            set('accent', button.dataset.value);
        } else if (action === 'design-colour') {
            set('accent', VARIABLE_PREFIX + button.dataset.value);
        } else if (action === 'design-custom') {
            // The field of colour is hidden behind its button, which opens its picker; a browser without showPicker clicks it.
            const field = panel.querySelector('[data-action="design-custom-value"]');
            field.value = custom;
            if (typeof field.showPicker === 'function') {
                field.showPicker();
            } else {
                field.click();
            }
        }
    });
    panel.addEventListener('change', (event) => {
        if (event.target.matches('[data-action="design-switch"]')) {
            set(event.target.dataset.key, event.target.checked);
        }
    });
    panel.addEventListener('input', (event) => {
        const field = event.target;
        if (field.matches('[data-action="design-share"]')) {
            lastShare = Number(field.value);
            set('width', field.value);
        } else if (field.matches('[data-action="design-custom-value"]')) {
            custom = field.value.toLowerCase();
            set('accent', custom);
        }
    });
    panel.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            onCancel();
        }
    });
    panel.querySelector('[data-close]')?.focus();
    refresh();

    return {
        close: () => {
            wrapper.remove();
            document.body.classList.remove('lmd-design-open');
            previous?.focus();
        },
        setBusy: (value) => {
            busy = value;
            refresh();
        },
    };
};
