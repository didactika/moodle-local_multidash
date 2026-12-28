/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells the person that something failed, with the dialog of Moodle for errors.
 *
 * @module     local_multidash/engine/report
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {requireAsync} from '@moodle/lms/core/amd';

/** The module of Moodle that shows errors. */
interface NotificationModule {
    exception(error: unknown): void;
}

/**
 * Show what went wrong, as Moodle does.
 *
 * @param error The error.
 * @returns Resolves once it is shown.
 */
export const report = async(error: unknown): Promise<void> => {
    const module = await requireAsync<NotificationModule | {default: NotificationModule}>('core/notification');
    ('default' in module ? module.default : module).exception(error);
};
