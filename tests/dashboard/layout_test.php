<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_multidash\dashboard;

use PHPUnit\Framework\Attributes\CoversClass;

/**
 * The layout of a dashboard: its sections, their columns, the regions they make and where blocks go when they change.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(layout::class)]
#[CoversClass(section::class)]
final class layout_test extends \advanced_testcase {
    /**
     * Without sections a layout has the one of a new dashboard; the drawer is on and the width is full unless said.
     */
    public function test_defaults(): void {
        $layout = layout::from_data([]);
        $this->assertSame(['md-main-a'], $layout->regions());
        $this->assertTrue($layout->drawer);
        $this->assertSame('full', $layout->width);

        $limited = layout::from_data(['sections' => '[]', 'drawer' => 0, 'width' => 'limited']);
        $this->assertFalse($limited->drawer);
        $this->assertSame('limited', $limited->width);
    }

    /**
     * Widths that cannot be used are split evenly, ids that cannot be used or are taken get a new one, and there are never
     * more sections than the most.
     */
    public function test_cleaning(): void {
        $layout = layout::from_data(['sections' => json_encode([
            ['id' => 'a', 'widths' => [8, 4]],
            ['id' => 'a', 'widths' => [10, 1, 1]],
            ['id' => 'NOT VALID', 'widths' => [2, 2, 2, 2, 2, 2]],
            ['id' => 'b', 'widths' => [7, 5]],
        ])]);
        $sections = $layout->sections;
        $this->assertSame([8, 4], $sections[0]->widths);
        $this->assertSame([4, 4, 4], $sections[1]->widths);
        $this->assertNotSame('a', $sections[1]->id);
        $this->assertSame([3, 3, 3, 3], $sections[2]->widths);
        $this->assertMatchesRegularExpression('/^[a-z]{1,6}$/', $sections[2]->id);
        $this->assertSame([7, 5], $sections[3]->widths);

        $many = array_fill(0, 20, ['widths' => [12]]);
        $this->assertCount(layout::MAX_SECTIONS, layout::from_data(['sections' => $many])->sections);
        $this->assertSame($layout->to_record(), layout::from_data($layout->to_record())->to_record());
    }

    /**
     * The regions go from the top left to the bottom right, fit the 16 characters of Moodle and come back whole from the
     * way Moodle reads the region a block is dragged to, which drops digits.
     */
    public function test_regions(): void {
        $layout = layout::from_data(['sections' => [
            ['id' => 'top', 'widths' => [12]],
            ['id' => 'abcdef', 'widths' => [3, 3, 3, 3]],
            ['widths' => [6, 6]],
        ]]);
        $first = array_slice($layout->regions(), 0, 5);
        $this->assertSame(['md-top-a', 'md-abcdef-a', 'md-abcdef-b', 'md-abcdef-c', 'md-abcdef-d'], $first);
        $this->assertSame('md-top-a', $layout->first_region());
        foreach ($layout->regions() as $region) {
            $this->assertLessThanOrEqual(16, strlen($region));
            $this->assertSame($region, clean_param($region, PARAM_ALPHAEXT));
        }
    }

    /**
     * The blocks of a column that is gone go to the last column of their section; the blocks of a section that is gone go to
     * the section above it, or to the first section when it was the first one.
     */
    public function test_relocations(): void {
        $before = layout::from_data(['sections' => [
            ['id' => 'one', 'widths' => [6, 6]],
            ['id' => 'two', 'widths' => [4, 4, 4]],
            ['id' => 'three', 'widths' => [12]],
        ]]);
        $after = $before->with_sections([['id' => 'two', 'widths' => [6, 6]], ['id' => 'three', 'widths' => [12]]]);
        $this->assertSame([
            'md-one-a' => 'md-two-a',
            'md-one-b' => 'md-two-a',
            'md-two-c' => 'md-two-b',
        ], $before->relocations($after));

        $middle = $before->with_sections([['id' => 'one', 'widths' => [6, 6]], ['id' => 'three', 'widths' => [12]]]);
        $this->assertSame(
            ['md-two-a' => 'md-one-a', 'md-two-b' => 'md-one-a', 'md-two-c' => 'md-one-a'],
            $before->relocations($middle)
        );
        $this->assertSame([], $before->relocations($before));
    }

    /**
     * The layout in a few words.
     */
    public function test_label(): void {
        $layout = layout::from_data(['sections' => [['id' => 'a', 'widths' => [12]], ['id' => 'b', 'widths' => [6, 6]]]]);
        $this->assertSame('2 sections · block drawer', $layout->label());
        $this->assertSame('1 section', layout::from_data(['drawer' => 0])->label());
    }

    /**
     * Out of edit mode the room of an empty column goes to the others, in the proportion they had, and adds up to the grid;
     * each width keeps the place of its column.
     */
    public function test_shown_widths(): void {
        $this->assertSame([12], (new section('a', [4, 8]))->shown_widths([true, false]));
        $this->assertSame([1 => 12], (new section('a', [4, 8]))->shown_widths([false, true]));
        $this->assertSame([4, 8], (new section('a', [4, 8]))->shown_widths([true, true]));
        $this->assertSame([0 => 4, 2 => 8], (new section('a', [3, 3, 6]))->shown_widths([true, false, true]));
        $this->assertSame([0 => 4, 1 => 4, 3 => 4], (new section('a', [3, 3, 3, 3]))->shown_widths([true, true, false, true]));
        // The part of the grid left by rounding goes to the column that lost the most to it.
        $this->assertSame([3, 9], (new section('a', [2, 5, 5]))->shown_widths([true, true, false]));
        $this->assertSame([], (new section('a', [6, 6]))->shown_widths([false, false]));
    }

    /**
     * A section that keeps its gaps shows every column as it is while one has blocks, and keeps the choice in the database.
     */
    public function test_keepgaps(): void {
        $section = new section('a', [3, 6, 3], true);
        $this->assertSame([3, 6, 3], $section->shown_widths([false, true, false]));
        $this->assertSame([], $section->shown_widths([false, false, false]));

        $this->assertFalse(section::from_data(['id' => 'a', 'widths' => [12]])->keepgaps);
        $kept = layout::from_data(['sections' => json_encode([$section->to_array()])])->sections[0];
        $this->assertTrue($kept->keepgaps);
        $this->assertSame([3, 6, 3], $kept->widths);
    }
}
