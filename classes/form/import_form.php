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

use local_multidash\access;
use local_multidash\exchange\importer;

/**
 * The first step of importing dashboards, in a dialog: the file another site exported. It is read and checked here; once
 * it is, the answer is the plan of the import, which the next step shows to be reviewed before anything is created.
 *
 * It is given, as arguments: scope (the dashboards of the site or the person's own).
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class import_form extends \core_form\dynamic_form {
    /**
     * The list the dashboards go to.
     *
     * @return string
     */
    private function scope(): string {
        return access::clean_scope($this->optional_param('scope', access::SCOPE_SITE, PARAM_ALPHA));
    }

    /**
     * The fields of the form.
     */
    protected function definition(): void {
        $mform = $this->_form;
        $mform->addElement('hidden', 'scope');
        $mform->setType('scope', PARAM_ALPHA);
        $mform->addElement('static', 'hint', '', \html_writer::span(
            get_string('import_hint', 'local_multidash'),
            'text-muted'
        ));
        $mform->addElement('filepicker', 'file', get_string('import_file', 'local_multidash'), null, [
            'accepted_types' => ['.json'],
            'maxbytes' => importer::MAX_BYTES,
        ]);
        $mform->addRule('file', get_string('required'), 'required', null, 'client');
    }

    /**
     * Check that a file was chosen and that it is one of dashboards this plugin can read.
     *
     * @param array $data What was sent.
     * @param array $files The files sent.
     * @return string[] Error by field.
     */
    public function validation($data, $files): array {
        $errors = parent::validation($data, $files);
        // The rule of the file picker is only checked in the browser, which a dialog does not do.
        if (!$errors && empty(file_get_draft_area_info((int) ($data['file'] ?? 0))['filecount'])) {
            $errors['file'] = get_string('required');
        }
        if (!$errors) {
            try {
                importer::from_draft((int) ($data['file'] ?? 0), $this->scope());
            } catch (\moodle_exception $exception) {
                $errors['file'] = $exception->getMessage();
            }
        }
        return $errors;
    }

    /**
     * The context of the dashboards.
     *
     * @return \context
     */
    protected function get_context_for_dynamic_submission(): \context {
        return \context_system::instance();
    }

    /**
     * Only whoever may import dashboards into the list uses the form.
     */
    protected function check_access_for_dynamic_submission(): void {
        access::require_import($this->scope());
    }

    /**
     * Read the file and say what importing it would do.
     *
     * @return array draftid (where the file is kept until it is imported), filename and plan.
     */
    public function process_dynamic_submission(): array {
        global $USER;

        $draftid = (int) $this->get_data()->file;
        $files = get_file_storage()->get_area_files(
            \context_user::instance($USER->id)->id,
            'user',
            'draft',
            $draftid,
            'id DESC',
            false
        );
        $file = reset($files);
        return [
            'draftid' => $draftid,
            'filename' => $file ? $file->get_filename() : '',
            'plan' => importer::from_draft($draftid, $this->scope())->plan(),
        ];
    }

    /**
     * The list the dashboards go to.
     */
    public function set_data_for_dynamic_submission(): void {
        $this->set_data(['scope' => $this->scope()]);
    }

    /**
     * The list the dashboards go to.
     *
     * @return \moodle_url
     */
    protected function get_page_url_for_dynamic_submission(): \moodle_url {
        return new \moodle_url($this->scope() === access::SCOPE_SITE ? '/local/multidash/manage.php' : '/local/multidash/mine.php');
    }
}
