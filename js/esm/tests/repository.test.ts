/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of the calls to the server: what each one asks for and how its answer is read.
 *
 * @module     local_multidash/tests/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {
    deleteDashboard, duplicateDashboard, getPage, importDashboards, moveDashboard, saveSections, setEnabled, setPreference,
    setRemember,
} from '../src/repository';
import {serverPage, serverRow} from './helpers';

const mockFetchOne = jest.fn();
jest.mock('@moodle/lms/core/ajax', () => ({
    fetchOne: (...args: unknown[]) => mockFetchOne(...args),
}));

describe('the lists', () => {
    beforeEach(() => mockFetchOne.mockResolvedValue(serverPage([serverRow(4, 'Study')], 'site', 13)));

    it('asks for one page and reads it', async() => {
        const page = await getPage('site', {search: 'study', filter: 'enabled', page: 1, perpage: 24});

        expect(mockFetchOne).toHaveBeenCalledWith({
            methodname: 'local_multidash_get_dashboards',
            args: {scope: 'site', search: 'study', filter: 'enabled', page: 1, perpage: 24},
        });
        expect(page).toMatchObject({total: 13, page: 0, exportable: true, scope: 'site'});
        expect(page.counts).toEqual({'': 13, enabled: 13, disabled: 0});
        expect(page.rows[0]).toMatchObject({id: 4, name: 'Study', canEdit: true, layoutLabel: '1 section'});
    });

    it.each([
        ['set_enabled', () => setEnabled(4, false), {id: 4, enabled: false}],
        ['move_dashboard', () => moveDashboard(4, -2), {id: 4, direction: -2}],
        ['duplicate_dashboard', () => duplicateDashboard(4), {id: 4}],
        ['delete_dashboard', () => deleteDashboard(4, 'all', true), {id: 4, scope: 'all', notify: true}],
    ])('%s answers with the first page of the list', async(name, call, args) => {
        const page = await call();

        expect(mockFetchOne).toHaveBeenCalledWith({methodname: `local_multidash_${name}`, args});
        expect(page).toMatchObject({total: 13, scope: 'site'});
    });

    it('imports what was chosen, with the targets chosen in place of others', async() => {
        mockFetchOne.mockResolvedValue({...serverPage([]), created: ['Study']});

        const result = await importDashboards('own', 77, [0, 2], {'3': 9}, true);

        expect(mockFetchOne.mock.calls[0][0].args)
            .toEqual({scope: 'own', draftid: 77, include: [0, 2], replacements: [{ref: 3, id: 9}], enable: true});
        expect(result.created).toEqual(['Study']);
        expect(result.page.rows).toEqual([]);
    });
});

describe('a dashboard', () => {
    it('sends the sections with keepgaps as a yes or no', async() => {
        mockFetchOne.mockResolvedValue({sections: [{id: 'a', widths: [12]}]});

        await expect(saveSections(4, [{id: 'a', widths: [12]}])).resolves.toEqual([{id: 'a', widths: [12]}]);
        expect(mockFetchOne.mock.calls[0][0].args).toEqual({id: 4, sections: [{id: 'a', widths: [12], keepgaps: false}]});
    });

    it('keeps whether the choice is remembered', async() => {
        mockFetchOne.mockResolvedValue({remember: true});

        await expect(setRemember(true)).resolves.toBe(true);
    });

    it('keeps a preference with the module of Moodle', async() => {
        const setUserPreference = jest.fn().mockResolvedValue(undefined);
        mockAmdModule('core_user/repository', {setUserPreference});

        await setPreference('local_multidash_collapsed', null);

        expect(setUserPreference).toHaveBeenCalledWith('local_multidash_collapsed', null);
    });
});
