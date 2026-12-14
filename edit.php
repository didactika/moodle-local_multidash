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
 * Create a dashboard: one of the site, or one of the person. A new dashboard starts with the blocks of the standard dashboard
 * and opens in edit mode, where its layout, its appearance and its blocks are chosen; its name and description are changed
 * there too, in a dialog.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\audience\resolver;
use local_multidash\dashboard\manager;
use local_multidash\form\dashboard_form;

require_once(__DIR__ . '/../../config.php');

$scope = optional_param('scope', access::SCOPE_SITE, PARAM_ALPHA) === access::SCOPE_OWN ? access::SCOPE_OWN : access::SCOPE_SITE;

require_login(null, false);
$context = context_system::instance();
require_capability(access::scope_capability($scope), $context);
if ($scope === access::SCOPE_OWN) {
    require_capability('local/multidash:view', $context);
}
$site = $scope === access::SCOPE_SITE;

$listurl = new moodle_url($site ? '/local/multidash/manage.php' : '/local/multidash/mine.php');
$title = get_string('edit_title_new', 'local_multidash');

if ($site) {
    // A page of the dashboards of the site, in the administration as their list is: its tabs, its heading, its breadcrumb.
    require_once($CFG->libdir . '/adminlib.php');
    admin_externalpage_setup('local_multidash_manage', '', ['scope' => $scope], new moodle_url('/local/multidash/edit.php'));
    navigation_node::override_active_url($listurl);
} else {
    $PAGE->set_context($context);
    $PAGE->set_url(new moodle_url('/local/multidash/edit.php', ['scope' => $scope]));
    $PAGE->set_pagelayout('standard');
    $PAGE->set_primary_active_tab('myhome');
    $PAGE->set_heading($title);
    $PAGE->navbar->add(get_string('mine_title', 'local_multidash'), $listurl);
}
$PAGE->set_title($title);
$PAGE->navbar->add($title);

$form = new dashboard_form($PAGE->url->out(false), ['scope' => $scope]);
$form->set_data(['scope' => $scope]);

if ($form->is_cancelled()) {
    redirect($listurl);
}

if ($data = $form->get_data()) {
    $data->description = $data->description_editor['text'] ?? '';
    $data->descriptionformat = $data->description_editor['format'] ?? FORMAT_HTML;
    unset($data->description_editor, $data->id);
    $dashboard = manager::instance()->create($data, $site ? null : (int) $USER->id);
    if (!$site && access::can_switch()) {
        // A dashboard a person makes for themselves is the one they go on using.
        (new resolver())->choose((int) $USER->id, $dashboard);
    }
    redirect(
        new moodle_url('/local/multidash/view.php', ['id' => $dashboard->id, 'edit' => 1, 'sesskey' => sesskey()]),
        get_string('notice_created', 'local_multidash', $dashboard->display_name()),
        null,
        \core\output\notification::NOTIFY_SUCCESS
    );
}

echo $OUTPUT->header();
if ($site) {
    // The heading of a page of the administration is the name of the site; the one of a person's own page is the title.
    echo $OUTPUT->heading($title);
}
echo html_writer::tag('p', get_string('edit_intro_new', 'local_multidash'), ['class' => 'text-muted']);
echo html_writer::start_div('lmd');
$form->display();
echo html_writer::end_div();
// The selects of the form open the menu of the plugin instead of the list of the browser.
echo html_writer::react_component('@moodle/lms/local_multidash/SelectMenus', []);
echo $OUTPUT->footer();
