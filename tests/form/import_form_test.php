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

namespace local_multidash\form;

/**
 * The first step of importing dashboards: the file, checked before anything is read from it.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_multidash\form\import_form
 */
final class import_form_test extends \advanced_testcase {
    /**
     * Check what was sent with the form, as the dialog sends it.
     *
     * @param int $draftid The draft area of the file picker.
     * @return string[] Error by field.
     */
    private function errors(int $draftid): array {
        $form = new import_form(null, null, 'post', '', [], true, ['scope' => 'site']);
        return $form->validation(['scope' => 'site', 'file' => $draftid], []);
    }

    /**
     * Put a file in a draft area of the person, as the file picker does.
     *
     * @param string $content What the file holds.
     * @return int The draft area.
     */
    private function draft(string $content): int {
        global $USER;
        $draftid = file_get_unused_draft_itemid();
        get_file_storage()->create_file_from_string([
            'contextid' => \context_user::instance($USER->id)->id,
            'component' => 'user',
            'filearea' => 'draft',
            'itemid' => $draftid,
            'filepath' => '/',
            'filename' => 'dashboards.json',
        ], $content);
        return $draftid;
    }

    public function test_asks_for_the_file_when_none_was_chosen(): void {
        $this->resetAfterTest();
        $this->setAdminUser();

        $this->assertSame(['file' => get_string('required')], $this->errors(file_get_unused_draft_itemid()));
    }

    public function test_says_when_a_file_is_not_one_of_dashboards(): void {
        $this->resetAfterTest();
        $this->setAdminUser();

        $this->assertSame(
            ['file' => get_string('import_invalid', 'local_multidash')],
            $this->errors($this->draft('Not dashboards'))
        );
    }

    public function test_takes_a_file_of_dashboards(): void {
        global $CFG;
        $this->resetAfterTest();
        $this->setAdminUser();

        $file = file_get_contents($CFG->dirroot . '/local/multidash/tests/fixtures/example-dashboards.json');
        $this->assertSame([], $this->errors($this->draft($file)));
    }
}
