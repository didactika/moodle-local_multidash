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
use local_multidash\dashboard\layout;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\style;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->libdir . '/formslib.php');

/**
 * The form of a dashboard: its name, its arrangement, its look and, for a dashboard of the site, who gets it.
 *
 * It is given, as custom data: scope (one of the scopes of {@see access}), creating (whether the dashboard is new) and
 * canassign (whether the person may say who gets it).
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class dashboard_form extends \moodleform {
    /**
     * The fields of the form.
     */
    protected function definition(): void {
        global $CFG;

        $mform = $this->_form;
        $site = $this->_customdata['scope'] === access::SCOPE_SITE;
        $creating = !empty($this->_customdata['creating']);

        \MoodleQuickForm::registerElementType(
            'multidash_layout',
            $CFG->dirroot . '/local/multidash/classes/form/layout_picker.php',
            layout_picker::class
        );

        $mform->addElement('hidden', 'id');
        $mform->setType('id', PARAM_INT);
        $mform->addElement('hidden', 'scope');
        $mform->setType('scope', PARAM_ALPHA);

        $mform->addElement('header', 'generalheader', get_string('general'));

        $mform->addElement('text', 'name', get_string('field_name', 'local_multidash'), ['maxlength' => 255, 'size' => 50]);
        $mform->setType('name', PARAM_TEXT);
        $mform->addRule('name', get_string('required'), 'required', null, 'client');
        $mform->addRule('name', get_string('maximumchars', '', 255), 'maxlength', 255, 'client');

        $mform->addElement(
            'textarea',
            'description',
            get_string('field_description', 'local_multidash'),
            ['rows' => 2, 'cols' => 50]
        );
        $mform->setType('description', PARAM_TEXT);
        $mform->addHelpButton('description', 'field_description', 'local_multidash');

        if ($site) {
            $mform->addElement('selectyesno', 'enabled', get_string('field_enabled', 'local_multidash'));
            $mform->setDefault('enabled', 1);
            $mform->addHelpButton('enabled', 'field_enabled', 'local_multidash');
        }

        if ($creating) {
            $mform->addElement('select', 'start', get_string('field_start', 'local_multidash'), [
                manager::START_EMPTY => get_string('start_empty', 'local_multidash'),
                manager::START_STANDARD => get_string('start_standard', 'local_multidash'),
            ]);
            $mform->setDefault('start', manager::START_EMPTY);
            $mform->addHelpButton('start', 'field_start', 'local_multidash');
        }

        $mform->addElement('header', 'layoutheader', get_string('field_layout', 'local_multidash'));
        $mform->setExpanded('layoutheader');
        $mform->addElement('multidash_layout', 'layout', get_string('field_layout', 'local_multidash'));
        $mform->setType('layout', PARAM_ALPHANUMEXT);
        $mform->setDefault('layout', layout::DEFAULT);
        $mform->addHelpButton('layout', 'field_layout', 'local_multidash');

        $mform->addElement('header', 'lookheader', get_string('form_look', 'local_multidash'));
        $mform->setExpanded('lookheader');
        foreach (array_keys(style::PROPERTIES) as $property) {
            $mform->addElement(
                'select',
                $property,
                get_string('field_' . $property, 'local_multidash'),
                style::options($property)
            );
            $mform->setDefault($property, style::clean($property, null));
            $mform->addHelpButton($property, 'field_' . $property, 'local_multidash');
        }

        if ($site && !empty($this->_customdata['canassign'])) {
            $this->audience_fields();
        }

        $submit = $creating ? get_string('action_create', 'local_multidash') : get_string('savechanges');
        $this->add_action_buttons(true, $submit);
    }

    /**
     * The fields that say who gets a dashboard of the site.
     */
    private function audience_fields(): void {
        $mform = $this->_form;

        $mform->addElement('header', 'audienceheader', get_string('form_audience', 'local_multidash'));
        $mform->setExpanded('audienceheader');
        $mform->addElement('static', 'audienceintro', '', get_string('form_audience_desc', 'local_multidash'));

        $mform->addElement(
            'advcheckbox',
            'everyone',
            get_string('audience_everyone', 'local_multidash'),
            get_string('audience_everyone_label', 'local_multidash')
        );

        $roles = [];
        foreach (role_fix_names(get_all_roles(), \context_system::instance(), ROLENAME_ORIGINAL) as $role) {
            if ($role->archetype !== 'guest') {
                $roles[$role->id] = $role->localname;
            }
        }
        $mform->addElement('autocomplete', 'roleids', get_string('audience_roles', 'local_multidash'), $roles, [
            'multiple' => true,
            'noselectionstring' => get_string('audience_none', 'local_multidash'),
        ]);
        $mform->addHelpButton('roleids', 'audience_roles', 'local_multidash');
        $mform->hideIf('roleids', 'everyone', 'checked');

        $mform->addElement('cohort', 'cohortids', get_string('audience_cohorts', 'local_multidash'), [
            'multiple' => true,
            'includes' => 'all',
            'noselectionstring' => get_string('audience_none', 'local_multidash'),
        ]);
        $mform->hideIf('cohortids', 'everyone', 'checked');

        $mform->addElement('autocomplete', 'userids', get_string('audience_users', 'local_multidash'), [], [
            'ajax' => 'core_user/form_user_selector',
            'multiple' => true,
            'noselectionstring' => get_string('audience_none', 'local_multidash'),
            'valuehtmlcallback' => static function ($userid): string {
                $user = \core_user::get_user((int) $userid);
                return $user ? s(fullname($user)) : '';
            },
        ]);
        $mform->hideIf('userids', 'everyone', 'checked');
    }

    /**
     * Check what was written.
     *
     * @param array $data What was sent.
     * @param array $files The files sent.
     * @return string[] Error by field.
     */
    public function validation($data, $files): array {
        $errors = parent::validation($data, $files);
        if (trim((string) ($data['name'] ?? '')) === '') {
            $errors['name'] = get_string('required');
        }
        return $errors;
    }
}
