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

use local_multidash\audience\assignment_store;
use local_multidash\audience\audience;
use local_multidash\audience\type\everyone;
use local_multidash\audience\type\registry;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * Who can see a dashboard of the site, chosen in a dialog: everyone, or the roles, cohorts, people and any other kind of
 * audience the site has, each kind in a field of its own that holds what the dashboard has now. Saving it replaces the
 * audience of the dashboard.
 *
 * It is given, as arguments: id (the dashboard).
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class audience_form extends \core_form\dynamic_form {
    /** @var string What the field of the targets of each kind is called, before the name of the kind. */
    public const TARGETS = 'targets_';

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
        // Everyone, or only whoever matches the choices that follow, which show only then.
        $types = registry::types();
        $mform->addElement('radio', 'everyone', '', $types[everyone::NAME]->label(), 1);
        $mform->addElement('radio', 'everyone', '', get_string('audience_chosen', 'local_multidash') .
            \html_writer::span(get_string('audience_hint', 'local_multidash'), 'd-block small text-muted'), 0);
        $mform->setType('everyone', PARAM_INT);
        $mform->setDefault('everyone', 1);

        foreach ($types as $name => $type) {
            if ($name === everyone::NAME) {
                continue;
            }
            $field = self::TARGETS . $name;
            if ($type->has_targets()) {
                $type->add_picker($mform, $field);
            } else {
                $mform->addElement('advcheckbox', $field, '', $type->label());
            }
            $mform->hideIf($field, 'everyone', 'eq', 1);
        }
    }

    /**
     * The context of the dashboards of the site.
     *
     * @return \context
     */
    protected function get_context_for_dynamic_submission(): \context {
        return \context_system::instance();
    }

    /**
     * Only whoever may say who sees the dashboards of the site uses the form, and only on one of them other than Moodle's.
     */
    protected function check_access_for_dynamic_submission(): void {
        require_capability('local/multidash:assign', $this->get_context_for_dynamic_submission());
        $dashboard = $this->dashboard();
        if (!$dashboard->is_site() || $dashboard->is_standard()) {
            throw new \moodle_exception('error_notsite', 'local_multidash');
        }
    }

    /**
     * Replace who can see the dashboard.
     *
     * @return array Whether nobody can see it now.
     */
    public function process_dynamic_submission(): array {
        $data = (array) $this->get_data();
        $rules = [];
        if (!empty($data['everyone'])) {
            $rules[everyone::NAME] = [0];
        } else {
            foreach (registry::types() as $name => $type) {
                $value = $data[self::TARGETS . $name] ?? null;
                if ($type->has_targets()) {
                    $rules[$name] = array_map('intval', (array) $value);
                } else if (!empty($value)) {
                    $rules[$name] = [0];
                }
            }
        }
        $audience = new audience($rules);
        manager::instance()->assign($this->dashboard(), $audience);
        return ['nobody' => $audience->is_empty(), 'count' => $audience->count()];
    }

    /**
     * Fill the form with who can see the dashboard now.
     */
    public function set_data_for_dynamic_submission(): void {
        $audience = (new assignment_store())->get($this->dashboard()->id);
        $data = ['id' => $this->dashboard()->id, 'everyone' => (int) $audience->everyone()];
        foreach (registry::types() as $name => $type) {
            if ($name !== everyone::NAME) {
                $data[self::TARGETS . $name] = $type->has_targets() ? $audience->ids($name) : (int) (bool) $audience->ids($name);
            }
        }
        $this->set_data($data);
    }

    /**
     * The list of the dashboards of the site.
     *
     * @return \moodle_url
     */
    protected function get_page_url_for_dynamic_submission(): \moodle_url {
        return new \moodle_url('/local/multidash/manage.php');
    }
}
