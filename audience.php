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
 * Who can see a dashboard of the site: the rules it has, each one removed with a button, and a form to add more.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\audience\assignment_store;
use local_multidash\audience\type\registry;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;
use local_multidash\form\audience_form;
use local_multidash\output\audience_page;

require_once(__DIR__ . '/../../config.php');

$id = required_param('id', PARAM_INT);
$remove = optional_param('remove', '', PARAM_ALPHANUMEXT);
$targetid = optional_param('targetid', 0, PARAM_INT);

require_login(null, false);
$context = context_system::instance();
require_capability('local/multidash:assign', $context);
$dashboard = (new store())->get($id);
if (!$dashboard->is_site() || $dashboard->is_standard()) {
    throw new moodle_exception('error_notsite', 'local_multidash');
}

$url = new moodle_url('/local/multidash/audience.php', ['id' => $dashboard->id]);
$title = get_string('audience_title', 'local_multidash', $dashboard->display_name());
$PAGE->set_context($context);
$PAGE->set_url($url);
$PAGE->set_pagelayout('admin');
$PAGE->set_title($title);
$PAGE->set_heading(get_string('manage_title', 'local_multidash'));
$PAGE->navbar->add(get_string('manage_title', 'local_multidash'), new moodle_url('/local/multidash/manage.php'));
$PAGE->navbar->add($title);

$assignments = new assignment_store();
$manager = manager::instance();

if ($remove !== '') {
    require_sesskey();
    $manager->assign($dashboard, $assignments->get($dashboard->id)->without($remove, $targetid));
    redirect($url, get_string('audience_removed', 'local_multidash'), null, \core\output\notification::NOTIFY_SUCCESS);
}

$form = new audience_form($url->out(false));
$form->set_data(['id' => $dashboard->id]);
if ($data = $form->get_data()) {
    $type = registry::get($data->type);
    $ids = $type->has_targets() ? (array) ($data->{audience_form::TARGETS . $type->name()} ?? []) : [0];
    $manager->assign($dashboard, $assignments->get($dashboard->id)->with($type->name(), $ids));
    redirect($url, get_string('audience_added', 'local_multidash'), null, \core\output\notification::NOTIFY_SUCCESS);
}

echo $OUTPUT->header();
echo $OUTPUT->render_from_template(
    'local_multidash/audience/page',
    (new audience_page($dashboard, $assignments->get($dashboard->id)))->export_for_template($OUTPUT)
);
echo html_writer::start_div('lmd mt-4');
echo $OUTPUT->heading(get_string('audience_add_heading', 'local_multidash'), 3, 'h5');
$form->display();
echo html_writer::end_div();
// The selects of the form open the menu of the plugin instead of the list of the browser.
echo html_writer::react_component('@moodle/lms/local_multidash/SelectMenus', []);
echo $OUTPUT->footer();
