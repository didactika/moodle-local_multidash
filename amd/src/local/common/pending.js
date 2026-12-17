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
 * Tells Moodle that the page is at work, so that Behat waits until it is done. The web services of Moodle do not say it.
 *
 * @module     local_multidash/local/common/pending
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Pending from 'core/pending';

/**
 * Say that something is on its way.
 *
 * @param {string} name What it is, such as list:draw.
 * @returns {function()} What to call once it is done.
 */
export const startPending = (name) => {
    const pending = new Pending(`local_multidash/${name}`);
    return () => pending.resolve();
};

/**
 * Say that something is on its way until it ends, well or badly.
 *
 * @template T
 * @param {string} name What it is, such as list:draw.
 * @param {Promise<T>} work What is on its way.
 * @returns {Promise<T>} The same, for whoever waits for it.
 */
export const whilePending = (name, work) => {
    const done = startPending(name);
    return work.finally(done);
};
