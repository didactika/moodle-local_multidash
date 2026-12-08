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
 * Create a dashboard, or change its details: one of the site, or one of the person.
 *
 * A new dashboard starts with the blocks of the standard dashboard and opens in edit mode, where its layout, its appearance
 * and its blocks are chosen.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\audience\resolver;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;
use local_multidash\form\dashboard_form;

require_once(__DIR__ . '/../../config.php');

$id = optional_param('id', 0, PARAM_INT);
$scope = optional_param('scope', access::SCOPE_SITE, PARAM_ALPHA);

require_login(null, false);
$context = context_system::instance();

$dashboard = $id ? (new store())->get($id) : null;
if ($dashboard !== null) {
    $scope = access::scope_of($dashboard);
    require_capability(access::editing_capability($dashboard), $context);
    access::require_edit($dashboard);
} else {
    $scope = $scope === access::SCOPE_OWN ? access::SCOPE_OWN : access::SCOPE_SITE;
    require_capability(access::scope_capability($scope), $context);
    if ($scope === access::SCOPE_OWN) {
        require_capability('local/multidash:view', $context);
    }
}
$site = $scope === access::SCOPE_SITE;

$listurl = new moodle_url($site ? '/local/multidash/manage.php' : '/local/multidash/mine.php');
$back = $dashboard === null ? $listurl : new moodle_url('/local/multidash/view.php', ['id' => $dashboard->id]);
$title = $dashboard === null ? get_string('edit_title_new', 'local_multidash')
    : get_string('edit_title', 'local_multidash', $dashboard->display_name());

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/multidash/edit.php', $id ? ['id' => $id] : ['scope' => $scope]));
$PAGE->set_pagelayout($site ? 'admin' : 'standard');
$PAGE->set_title($title);
$PAGE->set_heading($site ? get_string('manage_title', 'local_multidash') : get_string('mine_title', 'local_multidash'));
$PAGE->navbar->add(get_string($site ? 'manage_title' : 'mine_title', 'local_multidash'), $listurl);
$PAGE->navbar->add($title);

$form = new dashboard_form($PAGE->url->out(false), ['scope' => $scope, 'creating' => $dashboard === null]);
if ($dashboard !== null) {
    $form->set_data(['id' => $dashboard->id, 'scope' => $scope, 'name' => $dashboard->name, 'enabled' => (int) $dashboard->enabled,
        'description_editor' => ['text' => $dashboard->description, 'format' => $dashboard->descriptionformat]]);
} else {
    $form->set_data(['scope' => $scope]);
}

if ($form->is_cancelled()) {
    redirect($back);
}

if ($data = $form->get_data()) {
    $data->description = $data->description_editor['text'] ?? '';
    $data->descriptionformat = $data->description_editor['format'] ?? FORMAT_HTML;
    unset($data->description_editor);
    $manager = manager::instance();
    if ($dashboard === null) {
        $dashboard = $manager->create($data, $site ? null : (int) $USER->id);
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
    $dashboard = $manager->update($dashboard, $data);
    redirect(
        $back,
        get_string('notice_saved', 'local_multidash', $dashboard->display_name()),
        null,
        \core\output\notification::NOTIFY_SUCCESS
    );
}

echo $OUTPUT->header();
echo $OUTPUT->heading($title);
if ($dashboard === null) {
    echo html_writer::tag('p', get_string('edit_intro_new', 'local_multidash'), ['class' => 'text-muted']);
}
echo html_writer::start_div('lmd');
$form->display();
echo html_writer::end_div();
// The selects of the form open the menu of the plugin instead of the list of the browser.
echo html_writer::react_component('@moodle/lms/local_multidash/SelectMenus', []);
echo $OUTPUT->footer();
