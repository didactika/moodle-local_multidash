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

use local_multidash\dashboard\layout;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->libdir . '/form/static.php');

/**
 * The field of a form that chooses the arrangement of a dashboard: a group of radio buttons, each drawn as a card with a
 * small picture of its rows and columns.
 *
 * It is a static element for Moodle, so the form draws it in a row with its label like any other field, and it reads and
 * gives back its value like a field that is sent.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class layout_picker extends \MoodleQuickForm_static {
    /** @var string The arrangement that is chosen. */
    private string $layout = layout::DEFAULT;

    /**
     * Create the field.
     *
     * @param string|null $name Name of the field.
     * @param string|null $label Label of the field.
     */
    public function __construct($name = null, $label = null) {
        parent::__construct($name, $label, '');
    }

    // The names of the methods below are the ones the form library of Moodle calls.
    // phpcs:disable moodle.NamingConventions.ValidFunctionName.LowercaseMethod

    /**
     * Choose an arrangement.
     *
     * @param string|null $value Name of the arrangement.
     */
    public function setValue($value) {
        $this->layout = layout::clean(is_string($value) ? $value : null);
    }

    /**
     * The arrangement that is chosen.
     *
     * @return string
     */
    public function getValue() {
        return $this->layout;
    }

    /**
     * Take the value of the form: what was sent, or else what the form was given.
     *
     * @param string $event Name of the event.
     * @param mixed $arg Arguments of the event.
     * @param \HTML_QuickForm $caller The form.
     * @return bool
     */
    public function onQuickFormEvent($event, $arg, &$caller) {
        if ($event !== 'updateValue') {
            return parent::onQuickFormEvent($event, $arg, $caller);
        }
        $value = $this->_findValue($caller->_constantValues);
        if ($value === null) {
            $value = $this->_findValue($caller->_submitValues);
        }
        if ($value === null) {
            $value = $this->_findValue($caller->_defaultValues);
        }
        if ($value !== null) {
            $this->setValue($value);
        }
        return true;
    }

    /**
     * The value the form gives back.
     *
     * @param array $submitvalues What was sent.
     * @param bool $assoc Whether to give it back by the name of the field.
     * @return mixed
     */
    public function exportValue(&$submitvalues, $assoc = false) {
        $value = $this->_findValue($submitvalues);
        return $this->_prepareValue(layout::clean(is_string($value) ? $value : $this->layout), $assoc);
    }

    /**
     * The cards of the arrangements.
     *
     * @return string HTML.
     */
    public function toHtml() {
        global $OUTPUT;

        $choices = [];
        foreach (layout::keys() as $key) {
            $choices[] = [
                'key' => $key,
                'label' => layout::label($key),
                'checked' => $key === $this->layout,
                'rows' => array_map(static fn(array $columns): array => [
                    'columns' => array_map(static fn(int $weight): array => ['weight' => $weight], array_values($columns)),
                ], layout::rows($key)),
            ];
        }
        return $OUTPUT->render_from_template('local_multidash/form/layout_picker', [
            'name' => $this->getName(),
            'id' => $this->getAttribute('id'),
            'legend' => $this->getLabel(),
            'frozen' => $this->_flagFrozen,
            'choices' => $choices,
        ]);
    }

    /**
     * What a form that cannot be changed shows.
     *
     * @return string HTML.
     */
    public function getFrozenHtml() {
        return s(layout::label($this->layout));
    }

    // phpcs:enable
}
