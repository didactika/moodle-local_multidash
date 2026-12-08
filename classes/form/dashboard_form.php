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

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->libdir . '/formslib.php');

/**
 * The details of a dashboard: its name, what it is for and, for a dashboard of the site, whether people can use it. A new
 * dashboard starts with the blocks of the standard dashboard of Moodle; the layout, the appearance and the blocks are chosen
 * on the dashboard itself, in edit mode, and who can see a dashboard of the site on a page of its own.
 *
 * It is given, as custom data: scope (one of the scopes of {@see access}) and creating (whether the dashboard is new).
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
        $mform = $this->_form;
        $site = $this->_customdata['scope'] === access::SCOPE_SITE;
        $creating = !empty($this->_customdata['creating']);

        $mform->addElement('hidden', 'id');
        $mform->setType('id', PARAM_INT);
        $mform->addElement('hidden', 'scope');
        $mform->setType('scope', PARAM_ALPHA);

        $mform->addElement('text', 'name', get_string('field_name', 'local_multidash'), ['maxlength' => 255, 'size' => 50]);
        $mform->setType('name', PARAM_TEXT);
        $mform->addRule('name', get_string('required'), 'required', null, 'client');
        $mform->addRule('name', get_string('maximumchars', '', 255), 'maxlength', 255, 'client');

        $mform->addElement(
            'editor',
            'description_editor',
            get_string('field_description', 'local_multidash'),
            ['rows' => 4],
            self::editor_options()
        );
        $mform->setType('description_editor', PARAM_CLEANHTML);
        $mform->addHelpButton('description_editor', 'field_description', 'local_multidash');

        if ($site) {
            $mform->addElement(
                'advcheckbox',
                'enabled',
                get_string('field_enabled', 'local_multidash'),
                get_string('field_enabled_label', 'local_multidash')
            );
            $mform->setDefault('enabled', 1);
            $mform->addHelpButton('enabled', 'field_enabled', 'local_multidash');
        }

        $this->add_action_buttons(true, get_string($creating ? 'action_create' : 'savechanges', $creating ? 'local_multidash'
            : 'moodle'));
    }

    /**
     * The options of the editor of the description: text only, no files.
     *
     * @return array
     */
    public static function editor_options(): array {
        return ['maxfiles' => 0, 'noclean' => false, 'context' => \context_system::instance(), 'autosave' => false];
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
