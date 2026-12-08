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

// NOTE: no MOODLE_INTERNAL test here, this file may be required by behat before including /config.php.

require_once(__DIR__ . '/../../../../lib/behat/behat_base.php');

use Behat\Mink\Exception\ExpectationException;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

/**
 * Steps of the scenarios of the plugin.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class behat_local_multidash extends behat_base {
    /**
     * Disable the dashboard of Moodle that the installation adds to the list for everyone, for a scenario about the
     * dashboards it makes.
     *
     * @Given /^the dashboard of Moodle is disabled$/
     */
    public function the_dashboard_of_moodle_is_disabled(): void {
        $standard = (new store())->standard();
        if ($standard !== null) {
            manager::instance()->set_enabled($standard, false);
        }
    }

    /**
     * Put the focus on an element, as the keyboard does, to use the keys a control answers to. Moodle 4.5 has no step for it,
     * and the scenarios run on every version the plugin supports.
     *
     * @When /^I put the focus on the "(?P<element_string>(?:[^"]|\\")*)" "(?P<selector_string>[^"]*)"$/
     * @param string $element The element.
     * @param string $selectortype The kind of selector.
     */
    public function i_put_the_focus_on_the(string $element, string $selectortype): void {
        if (!$this->running_javascript()) {
            throw new ExpectationException('The focus can only be put on "' . $element . '" with JavaScript', $this->getSession());
        }
        $this->get_selected_node($selectortype, $element)->focus();
    }
}
