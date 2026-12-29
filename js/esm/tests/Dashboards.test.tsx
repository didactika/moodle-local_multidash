/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of a list: what it asks the server for and which answer it draws.
 *
 * @module     local_multidash/tests/Dashboards
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import Dashboards from '../src/Dashboards';
import {serverPage, serverRow} from './helpers';

const mockFetchOne = jest.fn();
jest.mock('@moodle/lms/core/ajax', () => ({
    fetchOne: (...args: unknown[]) => mockFetchOne(...args),
}));

interface Call {
    methodname: string;
    args: {search?: string; filter?: string; page?: number; scope?: string};
}

const STUDY = serverRow(4, 'Study');
const CAMPUS = serverRow(7, 'Campus');
const STRINGS = {
    'filter_name_site': 'Search', 'filter_name_all': 'Search', 'filter_enabled': 'Enabled', 'filters_reset': 'Clear',
    'action_disable': 'Disable', 'action_delete': 'Delete', 'core_delete': 'Yes, delete', 'row_more': 'More',
    'core_all': 'All', 'action_export_all': 'Export', 'no_dashboards_filtered': 'Nothing found', 'toast_error': 'It failed',
    'toast_disabled': 'Disabled', 'delete_confirm_other': '{name} of {owner} is deleted', 'delete_notify': 'Notify {n}',
    'toast_notice_failed': 'Not told', 'export_people_title': 'Personal data', 'export_people_continue': 'Download',
};

const methods = (): string[] => mockFetchOne.mock.calls.map(([call]: [Call]) => call.methodname.replace('local_multidash_', ''));
const asked = (): Call['args'] => mockFetchOne.mock.calls.at(-1)?.[0].args;
const show = (scope: 'site' | 'all' = 'site') => render(<Dashboards scope={scope} strings={STRINGS} canImport={false}
    urls={{'export': '/export.php?sesskey=x'}} perPageOptions={[12, 24, 48, 96]} />);

/**
 * Type in the search and let the wait for the typing pass.
 *
 * @param value What is typed.
 */
const type = async(value: string): Promise<void> => {
    fireEvent.change(screen.getByRole('searchbox'), {target: {value}});
    await act(() => new Promise((resolve) => {
        window.setTimeout(resolve, 350);
    }));
};

/**
 * Disable a dashboard from its menu.
 *
 * @param name The dashboard.
 */
const disable = (name: string): void => {
    fireEvent.click(screen.getByRole('button', {name: `More: ${name}`}));
    fireEvent.click(screen.getByRole('button', {name: /Disable/}));
};

describe('Dashboards', () => {
    const toast = jest.fn();

    beforeAll(() => {
        window.ResizeObserver = class {
            observe(): void {
                // Nothing is measured in a test.
            }

            unobserve(): void {
                // Nothing is measured in a test.
            }

            disconnect(): void {
                // Nothing is measured in a test.
            }
        };
    });

    beforeEach(() => {
        window.history.replaceState(null, '', '/local/multidash/manage.php');
        mockAmdModule('core/toast', {add: toast.mockResolvedValue(undefined)});
        mockAmdModule('bootstrap', {});
        mockFetchOne.mockImplementation(({methodname, args}: Call) => {
            const rows = [STUDY, CAMPUS].filter((row) => row.name.toLowerCase().includes(args.search ?? ''));
            return Promise.resolve(methodname.endsWith('set_enabled')
                ? serverPage([STUDY, {...CAMPUS, enabled: false}]) : serverPage(rows));
        });
    });

    it('asks for its first page and draws it', async() => {
        show();

        expect(await screen.findByText('Study')).toBeInTheDocument();
        expect(asked()).toEqual({scope: 'site', search: '', filter: '', page: 0, perpage: 12});
        expect(screen.getByRole('link', {name: /Export/})).toHaveAttribute('href', '/export.php?sesskey=x&scope=site');
    });

    it('asks for the page the address names', async() => {
        window.history.replaceState(null, '', '/local/multidash/manage.php?q=study&status=enabled&perpage=24');
        show();

        await screen.findByText('Study');
        expect(asked()).toEqual({scope: 'site', search: 'study', filter: 'enabled', page: 0, perpage: 24});
    });

    it('searches once the typing stops, and Behat waits for it', async() => {
        show();
        await screen.findByText('Campus');
        mockFetchOne.mockClear();

        fireEvent.change(screen.getByRole('searchbox'), {target: {value: 'st'}});
        expect(pendingStack).toContain('local_multidash/list:search');
        expect(methods()).toEqual([]);
        await type('study');

        expect(methods()).toEqual(['get_dashboards']);
        expect(asked()).toMatchObject({search: 'study'});
        expect(screen.queryByText('Campus')).not.toBeInTheDocument();
        await waitFor(() => expect([...completeStack].sort()).toEqual([...pendingStack].sort()));
    });

    it('draws the first page a change answers with, without asking for it again', async() => {
        show();
        await screen.findByText('Campus');
        mockFetchOne.mockClear();

        disable('Campus');

        await waitFor(() => expect(toast).toHaveBeenCalled());
        expect(methods()).toEqual(['set_enabled']);
    });

    it('asks for its page after a change when it is searched', async() => {
        show();
        await screen.findByText('Campus');
        await type('campus');
        mockFetchOne.mockClear();

        disable('Campus');

        await waitFor(() => expect(methods()).toEqual(['set_enabled', 'get_dashboards']));
        expect(asked()).toMatchObject({search: 'campus'});
    });

    it('does not draw the first page of another list', async() => {
        mockFetchOne.mockImplementation(({methodname}: Call) => Promise.resolve(
            serverPage([STUDY, CAMPUS], methodname.endsWith('delete_dashboard') ? 'site' : 'all')));
        show('all');
        await screen.findByText('Campus');
        mockFetchOne.mockClear();

        fireEvent.click(screen.getByRole('button', {name: 'Delete: Campus'}));
        fireEvent.click(screen.getByRole('button', {name: 'Yes, delete'}));

        await waitFor(() => expect(methods()).toEqual(['delete_dashboard', 'get_dashboards']));
    });

    it('never brings back an older search when a slow change answers', async() => {
        let answer: (page: unknown) => void = () => undefined;
        const server = mockFetchOne.getMockImplementation() as (call: Call) => Promise<unknown>;
        mockFetchOne.mockImplementation((call: Call) => (call.methodname.endsWith('set_enabled')
            ? new Promise((resolve) => {
                answer = resolve;
            }) : server(call)));
        show();
        await screen.findByText('Campus');

        disable('Campus');
        await type('study');
        await act(async() => answer(serverPage([STUDY, CAMPUS])));

        await waitFor(() => expect(toast).toHaveBeenCalled());
        expect(screen.getByText('Study')).toBeInTheDocument();
        expect(screen.queryByText('Campus')).not.toBeInTheDocument();
    });

    it('never draws an older search that answers last', async() => {
        const answers: Record<string, (page: unknown) => void> = {};
        mockFetchOne.mockImplementation(({args}: Call) => new Promise((resolve) => {
            answers[args.search ?? ''] = resolve;
        }));
        show();
        await type('campus');
        await type('study');

        await act(async() => answers.study(serverPage([STUDY])));
        await act(async() => answers.campus(serverPage([CAMPUS])));

        expect(screen.getByText('Study')).toBeInTheDocument();
        expect(screen.queryByText('Campus')).not.toBeInTheDocument();
    });

    it('tells the owner of a dashboard of someone else unless the switch is turned off', async() => {
        const theirs = serverRow(9, 'Mine', {site: false, owner: 'Ana Student', others: true, notifiable: true});
        mockFetchOne.mockImplementation(({methodname}: Call) => Promise.resolve(
            {...serverPage([theirs], 'all'), noticefailed: methodname.endsWith('delete_dashboard')}));
        show('all');
        await screen.findByText('Mine');

        fireEvent.click(screen.getByRole('button', {name: 'Delete: Mine'}));
        expect(screen.getByText('Mine of Ana Student is deleted')).toBeInTheDocument();
        expect(screen.getByRole('switch', {name: 'Notify Ana Student'})).toBeChecked();
        fireEvent.click(screen.getByRole('button', {name: 'Yes, delete'}));

        await waitFor(() => expect(toast).toHaveBeenCalledWith('Not told', {type: 'warning'}));
        const call = mockFetchOne.mock.calls.find(([sent]: [Call]) => sent.methodname.endsWith('delete_dashboard'));
        expect(call?.[0].args).toEqual({id: 9, scope: 'all', notify: true});
    });

    it('asks before downloading a file that holds data of people', async() => {
        mockFetchOne.mockResolvedValue({...serverPage([STUDY]), exportpeople: true});
        show();
        await screen.findByText('Study');

        const followed = fireEvent.click(screen.getByRole('link', {name: /Export/}));

        expect(followed).toBe(false);
        expect(screen.getByRole('dialog', {name: 'Personal data'})).toBeInTheDocument();
        expect(screen.getByRole('button', {name: 'Download'})).toBeInTheDocument();
    });

    it('says that a change failed and stays as it was', async() => {
        show();
        await screen.findByText('Campus');
        mockFetchOne.mockRejectedValueOnce(new Error('no'));

        disable('Campus');

        await waitFor(() => expect(toast).toHaveBeenCalledWith('It failed', {type: 'danger'}));
        expect(screen.getByText('Campus')).toBeInTheDocument();
        expect(screen.getByRole('searchbox')).toHaveValue('');
    });
});
