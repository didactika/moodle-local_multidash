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
 * The elements the scripts of the pages of the plugin look for, by page, as Moodle keeps them in the selectors module of a
 * component: the templates and the scripts name them in one place. The menus, tooltips, tables and dialogs of common/ keep the
 * attributes of their own.
 *
 * @module     local_multidash/selectors
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

export default {
    /** The list of dashboards and its rows. */
    list: {
        root: '[data-region="dashboards"]',
        tableWrap: '[data-region="tablewrap"]',
        row: 'tr[data-id]',
        rowHandle: '[data-region="row-handle"]',
        foot: '[data-region="foot"]',
        chip: '[data-region="chips"] [data-filter]',
        chipCount: '[data-region="chip-count"]',
        search: '[data-action="search"]',
        clearSearch: '[data-action="clear-search"]',
        clearFilters: '[data-region="filters"] [data-action="clearfilters"]',
        exportAll: '[data-action="export"]',
        importButton: '[data-action="import"]',
        actionable: '[data-action], [data-filter]',
    },
    /** The dialog that imports dashboards. */
    importer: {
        missing: '[data-region="import-missing"] > [data-ref]',
        missingBlock: '[data-region="import-missing-block"]',
        matched: '[data-region="import-matched"]',
        matchedText: '[data-region="import-matched-text"]',
        dashboards: '[data-region="import-dashboards"] > li',
        confirm: '[data-action="confirm-import"]',
        again: '[data-action="again"]',
        include: '[data-action="include"]',
        replace: '[data-action="replace"]',
        enable: '[data-action="enable"]',
    },
    /** A dashboard as it is shown, and folded. */
    view: {
        dashboard: '[data-region="local_multidash-dashboard"]',
        description: '[data-region="local_multidash-description"]',
        nobody: '[data-region="local_multidash-nobody"]',
        sections: '[data-region="local_multidash-sections"]',
        section: '[data-region="local_multidash-section"]',
        sectionRow: '[data-region="local_multidash-section-row"]',
        column: '[data-region="local_multidash-column"]',
        blockRegion: 'aside[data-blockregion]',
        fold: '[data-action="local_multidash-fold"]',
        switcher: '[data-region="local_multidash-switcher"]',
        remember: '[data-action="remember"]',
        rememberHelp: '[data-action="remember-help"]',
    },
    /** The tools of edit mode. */
    edit: {
        sectionTools: '[data-region="local_multidash-section-tools"]',
        sectionHandle: '[data-region="local_multidash-section-handle"]',
        insert: '[data-region="local_multidash-insert"]',
        resize: '[data-region="local_multidash-resize"]',
        resizeValue: '[data-region="local_multidash-resize-value"]',
        pageAction: '[data-action^="local_multidash-"]',
        sectionTool: '[data-action="split-choose"], [data-action="section-remove"], [data-action="section-keepgaps"]',
    },
    /** The panel Design. */
    design: {
        panel: '[data-region="local_multidash-design"]',
        tile: '[data-action="design-tile"]',
        share: '[data-region="local_multidash-share"]',
        shareLabel: '[data-region="local_multidash-share-label"]',
        swatch: '[data-region="local_multidash-swatch"]',
        swatchCheck: '[data-region="local_multidash-swatch-check"]',
        custom: '[data-action="design-custom"]',
        customValue: '[data-action="design-custom-value"]',
        save: '[data-action="design-save"]',
        toggle: '[data-action="design-switch"]',
        shareField: '[data-action="design-share"]',
    },
};
