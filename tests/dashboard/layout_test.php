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
        $this->assertSame(['md-main-1'], $layout->regions());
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
        $this->assertMatchesRegularExpression('/^[a-z0-9]{1,6}$/', $sections[2]->id);
        $this->assertSame([7, 5], $sections[3]->widths);

        $many = array_fill(0, 20, ['widths' => [12]]);
        $this->assertCount(layout::MAX_SECTIONS, layout::from_data(['sections' => $many])->sections);
        $this->assertSame($layout->to_record(), layout::from_data($layout->to_record())->to_record());
    }

    /**
     * The regions go from the top left to the bottom right, and fit the 16 characters of Moodle.
     */
    public function test_regions(): void {
        $layout = layout::from_data(['sections' => [
            ['id' => 'top', 'widths' => [12]],
            ['id' => 'abcdef', 'widths' => [3, 3, 3, 3]],
        ]]);
        $this->assertSame(['md-top-1', 'md-abcdef-1', 'md-abcdef-2', 'md-abcdef-3', 'md-abcdef-4'], $layout->regions());
        $this->assertSame('md-top-1', $layout->first_region());
        foreach ($layout->regions() as $region) {
            $this->assertLessThanOrEqual(16, strlen($region));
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
            'md-one-1' => 'md-two-1',
            'md-one-2' => 'md-two-1',
            'md-two-3' => 'md-two-2',
        ], $before->relocations($after));

        $middle = $before->with_sections([['id' => 'one', 'widths' => [6, 6]], ['id' => 'three', 'widths' => [12]]]);
        $this->assertSame(
            ['md-two-1' => 'md-one-1', 'md-two-2' => 'md-one-1', 'md-two-3' => 'md-one-1'],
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
}
