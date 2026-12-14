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

/**
 * Every dashboard: the ones of the site and the ones people made for themselves, to preview them and remove them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\output\manage_page;
use local_multidash\output\react_page;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->libdir . '/adminlib.php');

require_login(null, false);
require_capability('local/multidash:viewothers', context_system::instance());
admin_externalpage_setup('local_multidash_report');
// The list keeps its search, filter and page in the address: the menu and the breadcrumb are found by the page without them.
navigation_node::override_active_url($PAGE->url);

echo $OUTPUT->header();
echo $OUTPUT->heading(get_string('report_title', 'local_multidash'));
echo react_page::render(new manage_page(access::SCOPE_ALL), 'list');
echo $OUTPUT->footer();
