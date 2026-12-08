/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The types the pages of the plugin share.
 *
 * @module     local_multidash/types
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Looks a text of the page up, with its values in place. */
export type Text = (name: string, value?: string | number | Record<string, string | number>) => string;

/** A list of dashboards: the ones of the site, or the ones the person made. */
export type Scope = 'site' | 'own';

/** Someone a dashboard is given to. */
export interface AudienceItem {
    type: 'role' | 'cohort' | 'user';
    label: string;
}

/** One dashboard in a list. */
export interface DashboardRow {
    id: number;
    name: string;
    description: string;
    layout: string;
    layoutLabel: string;
    enabled: boolean;
    blocks: number;
    everyone: boolean;
    audience: AudienceItem[];
    /** How many more people get it than the ones named. */
    audienceMore: number;
    viewUrl: string;
    editUrl: string;
}

/** A row as the server writes it in the properties of the page. */
export interface ServerRow {
    id: number;
    name: string;
    description: string;
    layout: string;
    layoutlabel: string;
    enabled: boolean;
    blocks: number;
    everyone: boolean;
    audience: AudienceItem[];
    audiencemore: number;
    viewurl: string;
    editurl: string;
}

/** What the server gives the list of dashboards. */
export interface DashboardsProps {
    scope: Scope;
    strings: Record<string, string>;
    rows: ServerRow[];
    /** Whether the person chooses who gets each dashboard of the site. */
    canAssign: boolean;
    urls: {create: string; home: string};
    perPageOptions: number[];
}
