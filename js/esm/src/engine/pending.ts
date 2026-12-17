/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells Behat that something is on its way, so a test waits until the page shows it. Moodle tells it of each request; this is for
 * the rest: the wait for the typing to stop, the modules loaded on demand and drawing what the server answered.
 *
 * @module     local_multidash/engine/pending
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import Pending from '@moodle/lms/core/pending';

/**
 * Start something the tests have to wait for.
 *
 * @param action What it is, to tell it apart when a test waits for too long.
 * @returns What to call once the page shows it; calling it again does nothing.
 */
export const startPending = (action: string): (() => void) => {
    const pending = new Pending(`local_multidash/${action}`);
    return () => pending.resolve();
};

/**
 * Do something the tests have to wait for, whether it works or fails. It ends a moment after the work, once React has drawn what
 * the work changed.
 *
 * @param action What it is.
 * @param work What to do.
 * @returns What the work resolves to.
 */
export const whilePending = async<T>(action: string, work: () => Promise<T>): Promise<T> => {
    const done = startPending(action);
    try {
        return await work();
    } finally {
        window.setTimeout(done, 0);
    }
};
