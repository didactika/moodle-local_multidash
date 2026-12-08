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

namespace local_multidash\output;

use local_multidash\audience\resolver;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\section;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * The block regions a dashboard on the screen has, in edit mode and out of it.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(view_page::class)]
final class view_page_test extends \advanced_testcase {
    /**
     * Out of edit mode the page has the regions of the sections; in edit mode, every column each section could have and
     * the columns of spare sections with new ids, up to the most sections a dashboard can have.
     */
    public function test_regions(): void {
        global $PAGE, $USER;

        $this->resetAfterTest();
        $this->setAdminUser();
        $dashboard = $this->getDataGenerator()->get_plugin_generator('local_multidash')->create_dashboard([
            'name' => 'Example',
            'sections' => json_encode([['id' => 'top', 'widths' => [12]], ['id' => 'mid', 'widths' => [8, 4]]]),
        ]);
        $PAGE->set_url('/local/multidash/view.php', ['id' => $dashboard->id]);
        $PAGE->set_context($dashboard->context());

        $view = new view_page($dashboard, new resolver());
        $this->assertSame(['md-top-a', 'md-mid-a', 'md-mid-b'], $view->regions());

        $USER->editing = 1;
        $view = new view_page($dashboard, new resolver());
        $spares = $view->spares();
        $this->assertCount(layout::MAX_SECTIONS - 2, $spares);
        $ids = array_map(static fn(section $section): string => $section->id, $spares);
        $this->assertSame($ids, array_unique($ids));
        $this->assertNotContains('top', $ids);
        $this->assertNotContains('mid', $ids);
        $this->assertSame($spares, $view->spares());

        $regions = $view->regions();
        $this->assertCount(layout::MAX_SECTIONS * section::MAX_COLUMNS, $regions);
        $this->assertContains('md-top-d', $regions);
        $this->assertContains($spares[0]->region(3), $regions);
    }

    /**
     * A width chosen by hand is a class of the page, so the title of the page keeps to it too; the widths of the theme are not.
     */
    public function test_width_class(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $generator = $this->getDataGenerator()->get_plugin_generator('local_multidash');

        $this->assertSame('local-multidash-width-80', view_page::width_class($generator->create_dashboard(['width' => '80'])));
        $this->assertNull(view_page::width_class($generator->create_dashboard(['width' => 'limited'])));
        $this->assertNull(view_page::width_class($generator->create_dashboard(['width' => 'full'])));
        $this->assertStringNotContainsString('width', view_page::style($generator->create_dashboard(['width' => '80'])));
    }
}
