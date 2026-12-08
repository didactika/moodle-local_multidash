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
 * The dashboards a person made for themselves: the list they work on.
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

require_login(null, false);
$context = context_system::instance();
require_capability('local/multidash:createown', $context);
require_capability('local/multidash:view', $context);

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/multidash/mine.php'));
$PAGE->set_pagelayout('standard');
$PAGE->set_title(get_string('mine_title', 'local_multidash'));
$PAGE->set_heading(get_string('mine_title', 'local_multidash'));
$PAGE->set_primary_active_tab('myhome');

echo $OUTPUT->header();
$PAGE->requires->js_call_amd('local_multidash/list/index', 'init', ['[data-region="dashboards"]']);
$list = new manage_page(access::SCOPE_OWN);
echo $OUTPUT->render_from_template('local_multidash/list/page', $list->export_for_template($OUTPUT));
echo $OUTPUT->footer();
