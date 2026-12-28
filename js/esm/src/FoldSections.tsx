/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard. When they cannot be kept, the person is told and the section stays as they left it.
 *
 * @module     local_multidash/FoldSections
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useEffect, useRef} from 'react';
import {whilePending} from './engine/pending';
import {report} from './engine/report';
import {holdTooltipsToPointer} from './engine/tooltip';
import {setPreference} from './repository';

/** What the server gives the folding of sections. */
interface FoldSectionsProps {
    /** The dashboard. */
    id: number;
    /** The name of the user preference. */
    preference: string;
    /** The sections folded on every dashboard, by id of dashboard. */
    folded: Record<string, string[]>;
}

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
            const value = Object.keys(next).length > 0 ? JSON.stringify(next) : null;
            void whilePending('sections:fold', () => setPreference(preference, value)).catch(report);
        };
        document.addEventListener('click', toggle);
        return () => document.removeEventListener('click', toggle);
    }, [id, preference]);

    return null;
};

export default FoldSections;
