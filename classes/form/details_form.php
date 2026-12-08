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
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * The name and the description of a dashboard, changed in a dialog over the dashboard in edit mode.
 *
 * It is given, as arguments: id (the dashboard).
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class details_form extends \core_form\dynamic_form {
    /** @var dashboard|null The dashboard, read once. */
    private ?dashboard $dashboard = null;

    /**
     * The dashboard the form changes.
     *
     * @return dashboard
     */
    private function dashboard(): dashboard {
        $this->dashboard ??= (new store())->get($this->optional_param('id', 0, PARAM_INT));
        return $this->dashboard;
    }

    /**
     * The fields of the form.
     */
    protected function definition(): void {
        $mform = $this->_form;
        $mform->addElement('hidden', 'id');
        $mform->setType('id', PARAM_INT);
        dashboard_form::add_details($mform);
    }

    /**
     * Check the form.
     *
     * @param array $data The values.
     * @param array $files The files.
     * @return array The errors, by field.
     */
    public function validation($data, $files): array {
        $errors = parent::validation($data, $files);
        if (trim((string) ($data['name'] ?? '')) === '') {
            $errors['name'] = get_string('required');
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
     * Only whoever may change the dashboard changes its details.
     */
    protected function check_access_for_dynamic_submission(): void {
        access::require_edit($this->dashboard());
    }

    /**
     * Keep the details.
     *
     * @return array The name and the description as they are shown.
     */
    public function process_dynamic_submission(): array {
        $data = $this->get_data();
        $dashboard = manager::instance()->update($this->dashboard(), (object) [
            'name' => $data->name,
            'description' => $data->description_editor['text'] ?? '',
            'descriptionformat' => $data->description_editor['format'] ?? FORMAT_HTML,
        ]);
        return ['name' => $dashboard->name, 'description' => $dashboard->display_description()];
    }

    /**
     * Fill the form with the details of the dashboard.
     */
    public function set_data_for_dynamic_submission(): void {
        $dashboard = $this->dashboard();
        $this->set_data([
            'id' => $dashboard->id,
            'name' => $dashboard->name,
            'description_editor' => ['text' => $dashboard->description, 'format' => $dashboard->descriptionformat],
        ]);
    }

    /**
     * The page the dashboard is on.
     *
     * @return \moodle_url
     */
    protected function get_page_url_for_dynamic_submission(): \moodle_url {
        return new \moodle_url('/local/multidash/view.php', ['id' => $this->dashboard()->id]);
    }
}
