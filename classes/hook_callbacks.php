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
use core\hook\output\before_http_headers;
use core_user\hook\extend_default_homepage;
use local_multidash\audience\resolver;
use local_multidash\output\view_page;

/**
 * What the plugin does when Moodle asks its plugins: it takes the people who use a dashboard here from the dashboard of
 * Moodle to theirs, gives the dashboard of Moodle the menu to change to another dashboard, and offers the dashboards as a
 * start page.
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
        // Until the plugin is installed it has no tables to read.
        if (!get_config('local_multidash', 'version')) {
            return;
        }
        $current = self::resolver()->current((int) $USER->id);
        if ($current !== null && !$current->is_standard()) {
            redirect(new \moodle_url('/local/multidash/view.php'));
        }
    }

    /**
     * Put the menu to change to another dashboard on the dashboard of Moodle, on the line of its title, for whoever can use
     * the dashboard of Moodle among the dashboards of the plugin; and tell whoever edits it, and may change the default one,
     * that they are changing a copy of their own.
     *
     * @param before_http_headers $hook The hook.
     */
    public static function before_http_headers(before_http_headers $hook): void {
        global $CFG, $OUTPUT, $PAGE, $SCRIPT, $USER;

        unset($hook);
        if (
            $SCRIPT !== '/my/index.php' || $PAGE->pagetype !== 'my-index' || during_initial_install()
                || !empty($CFG->upgraderunning) || !isloggedin() || isguestuser()
        ) {
            return;
        }
        // Whoever edits the dashboard of Moodle changes a copy of their own; whoever may change the default one is told where.
        if ($PAGE->user_is_editing() && has_capability('moodle/my:configsyspages', \context_system::instance())) {
            $default = (new \moodle_url('/my/indexsys.php'))->out(false);
            \core\notification::info(get_string('standard_editown', 'local_multidash', $default));
        }
        if (!get_config('local_multidash', 'replacedashboard') || !get_config('local_multidash', 'version')) {
            return;
        }
        // The dashboard of Moodle is among the ones the person can use only while it is enabled; the dashboards were read
        // when the page started, to know whether to take the person to another one.
        $resolver = self::resolver();
        $standard = null;
        foreach ($resolver->available((int) $USER->id) as $dashboard) {
            if ($dashboard->is_standard()) {
                $standard = $dashboard;
                break;
            }
        }
        if ($standard === null) {
            return;
        }
        $menu = (new view_page($standard, $resolver))->menu_html($OUTPUT);
        if ($menu !== '') {
            $PAGE->add_header_action($menu);
        }
    }

    /**
     * The dashboards of the person, read once for the request: the hooks of the dashboard of Moodle both need them.
     *
     * @return resolver
     */
    private static function resolver(): resolver {
        static $resolver = null;
        $resolver ??= new resolver();
        return $resolver;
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
