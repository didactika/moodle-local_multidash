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
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard. When they cannot be kept, the person is told and the section stays as they left it.
 *
 * @module     local_multidash/fold
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {exception as displayException} from 'core/notification';
import {setUserPreference} from 'core_user/repository';
import {whilePending} from './local/common/pending';
import {holdTooltipsToPointer} from './local/common/tooltips';
import Selectors from './selectors';

/**
 * Start folding.
 *
 * @param {number} id The dashboard.
 * @param {string} preference The name of the user preference.
 * @param {Object<string, string[]>} folded The sections folded on every dashboard, by id of dashboard.
 */
export const init = (id, preference, folded) => {
    holdTooltipsToPointer();
    let all = {...folded};
    document.addEventListener('click', (event) => {
        const button = event.target instanceof Element ? event.target.closest(Selectors.view.fold) : null;
        const section = button?.closest(Selectors.view.section);
        const body = section?.querySelector(Selectors.view.sectionRow);
        if (!button || !section || !body) {
            return;
        }
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        body.hidden = !open;
        const sectionId = section.dataset.section ?? '';
        const mine = (all[id] ?? []).filter((item) => item !== sectionId);
        const next = {...all};
        delete next[id];
        if (!open) {
            mine.push(sectionId);
        }
        if (mine.length > 0) {
            next[id] = mine;
        }
        all = next;
        whilePending('fold:save',
            setUserPreference(preference, Object.keys(next).length > 0 ? JSON.stringify(next) : null).catch(displayException));
    });
};
