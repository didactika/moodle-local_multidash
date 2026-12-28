/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of folding the sections of a dashboard and of keeping them folded.
 *
 * @module     local_multidash/tests/FoldSections
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import FoldSections from '../src/FoldSections';

const PAGE = ['a', 'b'].map((id) => `<div data-region="local_multidash-section" data-section="${id}">
    <button type="button" data-action="local_multidash-fold" aria-expanded="true">Section ${id}</button>
    <div data-region="local_multidash-section-row">Blocks ${id}</div></div>`).join('');

describe('FoldSections', () => {
    const setUserPreference = jest.fn();
    const exception = jest.fn();

    beforeEach(() => {
        mockAmdModule('core_user/repository', {setUserPreference: setUserPreference.mockResolvedValue(undefined)});
        mockAmdModule('core/notification', {exception});
        mockAmdModule('bootstrap', {});
        const page = document.createElement('div');
        page.innerHTML = PAGE;
        document.body.replaceChildren(page);
    });

    it('folds only the section chosen and keeps the ones of other dashboards', async() => {
        render(<FoldSections id={4} preference="collapsed" folded={{'9': ['x']}} />);

        fireEvent.click(screen.getByRole('button', {name: 'Section a'}));

        expect(screen.getByText('Blocks a')).not.toBeVisible();
        expect(screen.getByText('Blocks b')).toBeVisible();
        expect(screen.getByRole('button', {name: 'Section a'})).toHaveAttribute('aria-expanded', 'false');
        await waitFor(() => expect(setUserPreference).toHaveBeenCalledWith('collapsed', '{"4":["a"],"9":["x"]}'));
    });

    it('opens it again and forgets it', async() => {
        render(<FoldSections id={4} preference="collapsed" folded={{}} />);

        fireEvent.click(screen.getByRole('button', {name: 'Section a'}));
        fireEvent.click(screen.getByRole('button', {name: 'Section a'}));

        expect(screen.getByText('Blocks a')).toBeVisible();
        await waitFor(() => expect(setUserPreference).toHaveBeenLastCalledWith('collapsed', null));
    });

    it('stays as it was left and says why when it cannot be kept', async() => {
        const error = new Error('no');
        setUserPreference.mockRejectedValue(error);
        render(<FoldSections id={4} preference="collapsed" folded={{}} />);

        fireEvent.click(screen.getByRole('button', {name: 'Section a'}));

        await waitFor(() => expect(exception).toHaveBeenCalledWith(error));
        expect(screen.getByText('Blocks a')).not.toBeVisible();
        expect(screen.getByRole('button', {name: 'Section a'})).toHaveAttribute('aria-expanded', 'false');
    });
});
