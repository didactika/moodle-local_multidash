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

use local_multidash\audience\type\registry;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->libdir . '/formslib.php');

/**
 * Add who can see a dashboard of the site: first the kind of audience (everyone, a role, a cohort, people by name or a kind
 * another plugin adds), then the field where that kind chooses its targets. Each kind draws its own field, so a new kind needs
 * nothing here.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class audience_form extends \moodleform {
    /** @var string What the field of the targets of a kind is called, before the name of the kind. */
    public const TARGETS = 'targets_';

    /**
     * The fields of the form.
     */
    protected function definition(): void {
        $mform = $this->_form;
        $mform->addElement('hidden', 'id');
        $mform->setType('id', PARAM_INT);

        $types = registry::types();
        $options = ['' => get_string('audience_choose_type', 'local_multidash')];
        foreach ($types as $name => $type) {
            $options[$name] = $type->label();
        }
        $mform->addElement('select', 'type', get_string('audience_type', 'local_multidash'), $options);
        $mform->setType('type', PARAM_ALPHANUMEXT);
        $mform->addHelpButton('type', 'audience_type', 'local_multidash');

        foreach ($types as $name => $type) {
            $field = self::TARGETS . $name;
            if ($type->has_targets()) {
                $type->add_picker($mform, $field);
                $mform->hideIf($field, 'type', 'neq', $name);
            }
        }

        $this->add_action_buttons(false, get_string('audience_add', 'local_multidash'));
    }

    /**
     * Check that a kind was chosen and, when it has targets, that some were.
     *
     * @param array $data What was sent.
     * @param array $files The files sent.
     * @return string[] Error by field.
     */
    public function validation($data, $files): array {
        $errors = parent::validation($data, $files);
        $type = registry::get((string) ($data['type'] ?? ''));
        if ($type === null) {
            $errors['type'] = get_string('audience_choose_type', 'local_multidash');
        } else if ($type->has_targets() && empty($data[self::TARGETS . $type->name()])) {
            $errors[self::TARGETS . $type->name()] = get_string('audience_pick_required', 'local_multidash');
        }
        return $errors;
    }
}
