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
 * Tests of the colour of a dashboard: a colour of Bootstrap, a colour of the theme or a custom colour.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(style::class)]
final class style_test extends \advanced_testcase {
    /**
     * A colour is kept as it is asked for when it exists, a custom colour in small letters, and any other one gives the colour
     * of a new dashboard.
     */
    public function test_clean_accent(): void {
        $this->assertSame('info', style::clean('accent', 'info'));
        $this->assertSame('var:--bs-teal', style::clean('accent', 'var:--bs-teal'));
        $this->assertSame('#1f6feb', style::clean('accent', '#1F6FEB'));
        $this->assertSame('primary', style::clean('accent', '#1f6fe'));
        $this->assertSame('primary', style::clean('accent', 'red'));
        $this->assertSame('primary', style::clean('accent', '#1f6feb; color: red'));
        $this->assertSame('primary', style::clean('accent', null));
    }

    /**
     * The value of CSS of a colour of the theme is its custom property, the one of a custom colour is the colour, and a colour
     * of Bootstrap by its name has none: the styles of the plugin give it.
     */
    public function test_colour(): void {
        $this->assertSame('var(--bs-teal)', style::colour('var:--bs-teal'));
        $this->assertSame('#1f6feb', style::colour('#1F6FEB'));
        $this->assertNull(style::colour('success'));
        $this->assertNull(style::colour('var:--bs-teal); color: red'));
    }
}
