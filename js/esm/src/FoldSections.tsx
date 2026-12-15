/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard.
 *
 * @module     local_multidash/FoldSections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useRef} from 'react';
import {requireAsync} from '@moodle/lms/core/amd';
import {holdTooltipsToPointer} from './engine/tooltip';

/** What the server gives the folding of sections. */
interface FoldSectionsProps {
    /** The dashboard. */
    id: number;
    /** The name of the user preference. */
    preference: string;
    /** The sections folded on every dashboard, by id of dashboard. */
    folded: Record<string, string[]>;
}

interface UserRepository {
    setUserPreference(name: string, value?: string | null): Promise<unknown>;
}

/**
 * Keep a user preference of the person.
 *
 * @param name Its name.
 * @param value Its value, or null to remove it.
 * @returns Resolves once it is kept.
 */
const keep = async(name: string, value: string | null): Promise<void> => {
    const module = await requireAsync<UserRepository | {default: UserRepository}>('core_user/repository');
    const repository = 'default' in module ? module.default : module;
    await repository.setUserPreference(name, value);
};

const FoldSections = ({id, preference, folded}: FoldSectionsProps) => {
    const all = useRef<Record<string, string[]>>({...folded});

    useEffect(() => holdTooltipsToPointer(), []);
    useEffect(() => {
        const toggle = (event: MouseEvent): void => {
            const button = event.target instanceof Element
                ? event.target.closest<HTMLButtonElement>('[data-action="local_multidash-fold"]') : null;
            const section = button?.closest<HTMLElement>('[data-region="local_multidash-section"]');
            const body = section?.querySelector<HTMLElement>('[data-region="local_multidash-section-row"]');
            if (!button || !section || !body) {
                return;
            }
            const open = button.getAttribute('aria-expanded') !== 'true';
            button.setAttribute('aria-expanded', String(open));
            body.hidden = !open;
            const sectionId = section.dataset.section ?? '';
            const mine = (all.current[id] ?? []).filter((item) => item !== sectionId);
            const next = {...all.current};
            delete next[id];
            if (!open) {
                mine.push(sectionId);
            }
            if (mine.length > 0) {
                next[id] = mine;
            }
            all.current = next;
            void keep(preference, Object.keys(next).length > 0 ? JSON.stringify(next) : null).catch(() => undefined);
        };
        document.addEventListener('click', toggle);
        return () => document.removeEventListener('click', toggle);
    }, [id, preference]);

    return null;
};

export default FoldSections;
