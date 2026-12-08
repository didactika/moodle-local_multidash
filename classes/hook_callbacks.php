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

namespace local_multidash;

use core\hook\after_config;
use core_user\hook\extend_default_homepage;
use local_multidash\audience\resolver;

/**
 * What the plugin does when Moodle asks its plugins: it takes the people who have a dashboard here from the dashboard of
 * Moodle to theirs, and offers the dashboards as a start page.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class hook_callbacks {
    /** @var string The parameter that asks for the dashboard of Moodle itself, whatever the person could use here. */
    public const STANDARD_PARAM = 'standard';

    /**
     * Send a person who opens the dashboard of Moodle to the dashboard they are using, when they have one.
     *
     * @param after_config $hook The hook.
     */
    public static function after_config(after_config $hook): void {
        global $CFG, $SCRIPT, $USER;

        unset($hook);
        if ($SCRIPT !== '/my/index.php' || CLI_SCRIPT || AJAX_SCRIPT || during_initial_install() || !empty($CFG->upgraderunning)) {
            return;
        }
        if (!isloggedin() || isguestuser() || !get_config('local_multidash', 'replacedashboard')) {
            return;
        }
        // Whoever turns the editing on, resets the page or asks for the dashboard of Moodle is working on that one.
        foreach ([self::STANDARD_PARAM, 'edit', 'reset', 'setdefaulthome'] as $param) {
            if (optional_param($param, null, PARAM_BOOL) !== null) {
                return;
            }
        }
        if (moodle_needs_upgrading() || !get_config('local_multidash', 'version')) {
            return;
        }
        if ((new resolver())->current((int) $USER->id) !== null) {
            redirect(new \moodle_url('/local/multidash/view.php'));
        }
    }

    /**
     * Offer the dashboards as the page a site or a person starts on.
     *
     * @param extend_default_homepage $hook The hook.
     */
    public static function extend_default_homepage(extend_default_homepage $hook): void {
        $hook->add_option(new \moodle_url('/local/multidash/view.php'), new \lang_string('homepage_option', 'local_multidash'));
    }
}
