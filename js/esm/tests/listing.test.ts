/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of what a list keeps in the address and of the rows each page covers.
 *
 * @module     local_multidash/tests/listing
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {parseState, stateQuery} from '../src/lib/listing';
import {lastPage, pageRange} from '../src/lib/paging';

const SIZES = [12, 24, 48, 96];

describe('parseState', () => {
    it('asks for the first page of everything when the address says nothing', () => {
        expect(parseState('', 12, SIZES)).toEqual({query: '', status: '', perpage: 12, page: 0});
    });

    it('reads the search, the filter, the size and the page', () => {
        expect(parseState('?q=study&status=enabled&perpage=24&page=2', 12, SIZES))
            .toEqual({query: 'study', status: 'enabled', perpage: 24, page: 2});
    });

    it.each(['0', '13', '1000', 'all'])('does not take %s as a size of page', (size) => {
        expect(parseState(`?perpage=${size}`, 12, SIZES).perpage).toBe(12);
    });

    it('leaves out a filter that does not exist and a page that is not one', () => {
        expect(parseState('?status=other&page=-1', 12, SIZES)).toMatchObject({status: '', page: 0});
        expect(parseState('?page=1.5', 12, SIZES).page).toBe(0);
    });
});

describe('stateQuery', () => {
    it('leaves out what is as if nothing was asked', () => {
        expect(stateQuery({query: '', status: '', perpage: 12, page: 0}, 12)).toBe('');
    });

    it('is read back as it was written', () => {
        const state = {query: 'a & b', status: 'disabled', perpage: 48, page: 3};
        expect(parseState(stateQuery(state, 12), 12, SIZES)).toEqual(state);
    });

    it('keeps the parameters that are not of the list', () => {
        expect(stateQuery({query: '', status: '', perpage: 12, page: 1}, 12, '?section=x&q=old')).toBe('?section=x&page=1');
    });
});

describe('pages', () => {
    it('covers whole pages, the last one in part and an empty list', () => {
        expect(pageRange(0, 12, 13)).toEqual({from: 1, to: 12});
        expect(pageRange(1, 12, 13)).toEqual({from: 13, to: 13});
        expect(pageRange(0, 12, 0)).toEqual({from: 0, to: 0});
    });

    it('knows the last page', () => {
        expect([0, 12, 13].map((total) => lastPage(12, total))).toEqual([0, 0, 1]);
    });
});
