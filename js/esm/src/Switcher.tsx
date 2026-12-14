/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The switch "Open it next time" of the menu of a dashboard. The server draws it as a link that saves and comes back to the
 * page; here it turns over in place and saves in the background, and the menu stays open. When saving fails it turns back.
 *
 * @module     local_multidash/Switcher
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect} from 'react';
import {fetchOne} from '@moodle/lms/core/ajax';
import {requireAsync} from '@moodle/lms/core/amd';

interface NotificationModule {
    exception(error: unknown): void;
}

/**
 * Show what went wrong, as Moodle does.
 *
 * @param error The error.
 */
const report = async(error: unknown): Promise<void> => {
    const module = await requireAsync<NotificationModule | {default: NotificationModule}>('core/notification');
    ('default' in module ? module.default : module).exception(error);
};

/**
 * Show the switch on or off, with its link turning it the other way, for whoever opens it in a new tab.
 *
 * @param item The switch.
 * @param on Whether it is on.
 */
const show = (item: HTMLAnchorElement, on: boolean): void => {
    item.setAttribute('aria-checked', String(on));
    const url = new URL(item.href);
    url.searchParams.set('remember', on ? '0' : '1');
    item.href = url.toString();
};

/**
 * Turn the switch over and save it. A click while it saves is let go: the switch already shows what will be saved.
 *
 * @param item The switch.
 */
const turn = async(item: HTMLAnchorElement): Promise<void> => {
    if (item.getAttribute('aria-busy') === 'true') {
        return;
    }
    const on = item.getAttribute('aria-checked') !== 'true';
    show(item, on);
    item.setAttribute('aria-busy', 'true');
    try {
        const result = await fetchOne<{remember: boolean}>({methodname: 'local_multidash_set_remember', args: {remember: on}});
        show(item, result.remember);
    } catch (error) {
        show(item, !on);
        void report(error);
    } finally {
        item.removeAttribute('aria-busy');
    }
};

/**
 * The switch of an event, if the event happened on one.
 *
 * @param event The event.
 * @returns The switch, or nothing.
 */
const switchOf = (event: Event): HTMLAnchorElement | null => (event.target instanceof Element
    ? event.target.closest<HTMLAnchorElement>('[data-region="local_multidash-switcher"] [data-action="remember"]') : null);

const Switcher = () => {
    useEffect(() => {
        // The events are caught on the way down, before they reach the menu, where Bootstrap would close it.
        const click = (event: MouseEvent): void => {
            const item = switchOf(event);
            if (item) {
                event.preventDefault();
                event.stopPropagation();
                void turn(item);
            }
        };
        // A switch turns with the space bar too, which on a link would scroll the page and close the menu.
        const key = (event: KeyboardEvent): void => {
            const item = switchOf(event);
            if (item && event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                void turn(item);
            }
        };
        document.addEventListener('click', click, true);
        document.addEventListener('keydown', key, true);
        return () => {
            document.removeEventListener('click', click, true);
            document.removeEventListener('keydown', key, true);
        };
    }, []);

    return null;
};

export default Switcher;
