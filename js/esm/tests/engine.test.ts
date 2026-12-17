/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tests of the texts of the pages, of the keys that move things and of what Behat waits for.
 *
 * @module     local_multidash/tests/engine
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {stepOf} from '../src/engine/dragsort';
import {whilePending} from '../src/engine/pending';
import {createText, escape} from '../src/engine/text';

describe('createText', () => {
    const text = createText({one: 'Delete {n}?', many: '{count} in {file}'});

    it('puts one value or several in their places', () => {
        expect(text('one', 'Study')).toBe('Delete Study?');
        expect(text('many', {count: 2, file: 'a.json'})).toBe('2 in a.json');
    });

    it('gives an empty text for one it does not have', () => {
        expect(text('none')).toBe('');
    });
});

describe('escape', () => {
    it('makes a name safe inside HTML', () => {
        expect(escape('<b title="x">\'&')).toBe('&lt;b title=&quot;x&quot;&gt;&#39;&amp;');
    });
});

describe('stepOf', () => {
    it('moves with the up and down arrows only', () => {
        expect(['ArrowUp', 'ArrowDown', 'Enter'].map(stepOf)).toEqual([-1, 1, 0]);
    });
});

describe('whilePending', () => {
    const settled = () => new Promise((resolve) => {
        window.setTimeout(resolve, 5);
    });

    it('makes Behat wait until the work is done', async() => {
        let finish: (value: string) => void = () => undefined;
        const result = whilePending('test:work', () => new Promise<string>((resolve) => {
            finish = resolve;
        }));
        expect(pendingStack).toContain('local_multidash/test:work');
        await settled();
        expect(completeStack).not.toContain('local_multidash/test:work');

        finish('done');
        await expect(result).resolves.toBe('done');
        await settled();
        expect(completeStack).toContain('local_multidash/test:work');
    });

    it('lets Behat go on when the work fails', async() => {
        await expect(whilePending('test:fail', () => Promise.reject(new Error('no')))).rejects.toThrow('no');
        await settled();
        expect(completeStack).toContain('local_multidash/test:fail');
    });
});
