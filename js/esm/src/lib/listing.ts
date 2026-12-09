/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What a person asked of a list (a search, a filter, a page) and the rows that answer it. Everything is filtered and paged
 * in the browser, since a site has a handful of dashboards.
 *
 * @module     local_multidash/lib/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** What a person asked of a list. */
export interface ListState {
    query: string;
    /** One of the filters, or an empty text for every row. */
    status: string;
    perpage: number;
    /** Page, counted from 0. */
    page: number;
}

/** What a row has to say for the filters to find it. */
export interface Findable {
    /** Texts that the search looks in. */
    texts: string[];
    /** The filters the row answers to. */
    tags: string[];
}

/** The filters a list can be narrowed to, by list: the status in the list of the site, the kind in the list of every dashboard. */
export const FILTERS: Record<string, string[]> = {site: ['enabled', 'disabled'], own: [], all: ['site', 'own']};

/** Every filter, of any list. */
export const STATUSES = ['enabled', 'disabled', 'site', 'own'];

/**
 * Read what was asked from the query of an address.
 *
 * @param search The query of the address, with or without the question mark.
 * @param perpage Size of the page when the address does not say.
 * @param options Sizes of page that exist.
 * @returns The state.
 */
export const parseState = (search: string, perpage: number, options: number[]): ListState => {
    const params = new URLSearchParams(search);
    const asked = Number(params.get('perpage'));
    const page = Number(params.get('page'));
    const status = params.get('status') ?? '';
    return {
        query: params.get('q') ?? '',
        status: STATUSES.includes(status) ? status : '',
        perpage: params.has('perpage') && options.includes(asked) ? asked : perpage,
        page: Number.isInteger(page) && page > 0 ? page : 0,
    };
};

/**
 * The query of an address that says what was asked, leaving out what is the same as if nothing had been asked. The other
 * parameters of the address, such as the section of the administration, are kept.
 *
 * @param state What was asked.
 * @param perpage Size of the page when nothing is asked.
 * @param search The query the address has now.
 * @returns The query, with the question mark when there is any.
 */
export const stateQuery = (state: ListState, perpage: number, search = ''): string => {
    const params = new URLSearchParams(search);
    const put = (name: string, value: string): void => (value ? params.set(name, value) : params.delete(name));
    put('q', state.query);
    put('status', state.status);
    put('perpage', state.perpage !== perpage ? String(state.perpage) : '');
    put('page', state.page > 0 ? String(state.page) : '');
    const text = params.toString();
    return text ? '?' + text : '';
};

/**
 * Whether a row is what was asked for.
 *
 * @param row The row.
 * @param state What was asked.
 * @returns True when the row is shown.
 */
export const matches = (row: Findable, state: ListState): boolean => {
    if (state.status && !row.tags.includes(state.status)) {
        return false;
    }
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
        return true;
    }
    const haystack = row.texts.join(' ').toLowerCase();
    return words.every((word) => haystack.includes(word));
};

/** A page of a list. */
export interface Page<T> {
    rows: T[];
    /** The page, counted from 0, which is the last one that exists when a later one was asked for. */
    page: number;
    pages: number;
    total: number;
}

/**
 * The rows of one page.
 *
 * @param rows All the rows.
 * @param page Page, counted from 0.
 * @param perpage Rows on a page.
 * @returns The page.
 */
export const paginate = <T>(rows: T[], page: number, perpage: number): Page<T> => {
    // A size of 0 is every row at once.
    const size = perpage > 0 ? perpage : Math.max(1, rows.length);
    const pages = Math.max(1, Math.ceil(rows.length / size));
    const at = Math.min(Math.max(0, page), pages - 1);
    return {rows: rows.slice(at * size, (at + 1) * size), page: at, pages, total: rows.length};
};
