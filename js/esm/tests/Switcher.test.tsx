/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of the check that remembers the dashboard a person switches to.
 *
 * @module     local_multidash/tests/Switcher
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import Switcher from '../src/Switcher';

const mockFetchOne = jest.fn();
jest.mock('@moodle/lms/core/ajax', () => ({
    fetchOne: (...args: unknown[]) => mockFetchOne(...args),
}));

describe('Switcher', () => {
    const exception = jest.fn();

    beforeEach(() => {
        mockAmdModule('core/notification', {exception});
        mockAmdModule('bootstrap', {});
        const menu = document.createElement('div');
        menu.dataset.region = 'local_multidash-switcher';
        menu.innerHTML = '<a href="https://example.com/view.php?remember=1" role="menuitemcheckbox" aria-checked="false" '
            + 'data-action="remember">Remember</a>';
        document.body.replaceChildren(menu);
        render(<Switcher />);
    });

    it('turns over in place and is kept', async() => {
        mockFetchOne.mockResolvedValue({remember: true});
        const check = screen.getByRole('menuitemcheckbox');

        fireEvent.click(check);

        expect(check).toHaveAttribute('aria-checked', 'true');
        await waitFor(() => expect(check).not.toHaveAttribute('aria-busy'));
        expect(check).toHaveAttribute('aria-checked', 'true');
        expect(check).toHaveAttribute('href', 'https://example.com/view.php?remember=0');
        expect(mockFetchOne).toHaveBeenCalledWith({methodname: 'local_multidash_set_remember', args: {remember: true}});
    });

    it('turns back and says why when it cannot be kept', async() => {
        const error = new Error('no');
        mockFetchOne.mockRejectedValue(error);
        const check = screen.getByRole('menuitemcheckbox');

        fireEvent.click(check);

        await waitFor(() => expect(exception).toHaveBeenCalledWith(error));
        expect(check).toHaveAttribute('aria-checked', 'false');
    });
});
