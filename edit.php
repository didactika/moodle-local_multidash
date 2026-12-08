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
 * Create or change a dashboard: one of the site, or one of the person.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\audience\assignment_store;
use local_multidash\audience\audience;
use local_multidash\audience\resolver;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;
use local_multidash\dashboard\style;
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
    require_capability($scope === access::SCOPE_SITE ? 'local/multidash:manage' : 'local/multidash:createown', $context);
    if ($scope === access::SCOPE_OWN) {
        require_capability('local/multidash:view', $context);
    }
}
$site = $scope === access::SCOPE_SITE;
$canassign = $site && access::can_assign();

$listurl = new moodle_url($site ? '/local/multidash/manage.php' : '/local/multidash/mine.php');
$title = get_string($dashboard === null ? 'edit_title_new' : 'edit_title', 'local_multidash');

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/multidash/edit.php', $id ? ['id' => $id] : ['scope' => $scope]));
$PAGE->set_pagelayout($site ? 'admin' : 'standard');
$PAGE->set_title($title);
$PAGE->set_heading($site ? get_string('manage_title', 'local_multidash') : get_string('mine_title', 'local_multidash'));
$PAGE->navbar->add(get_string($site ? 'manage_title' : 'mine_title', 'local_multidash'), $listurl);
$PAGE->navbar->add($title);

$form = new dashboard_form($PAGE->url->out(false), ['scope' => $scope, 'creating' => $dashboard === null,
    'canassign' => $canassign]);
$assignments = new assignment_store();
$manager = manager::instance();

if ($dashboard !== null) {
    $data = ['id' => $dashboard->id, 'scope' => $scope, 'name' => $dashboard->name, 'description' => $dashboard->description,
        'enabled' => (int) $dashboard->enabled, 'layout' => $dashboard->layout];
    foreach (array_keys(style::PROPERTIES) as $property) {
        $data[$property] = $dashboard->$property;
    }
    if ($canassign) {
        $audience = $assignments->get($dashboard->id);
        $data += ['everyone' => (int) $audience->everyone, 'roleids' => $audience->roleids, 'cohortids' => $audience->cohortids,
            'userids' => $audience->userids];
    }
    $form->set_data($data);
} else {
    $form->set_data(['scope' => $scope]);
}

if ($form->is_cancelled()) {
    redirect($listurl);
}

if ($data = $form->get_data()) {
    if ($dashboard === null) {
        $dashboard = $manager->create($data, $site ? null : (int) $USER->id, $data->start ?? manager::START_EMPTY);
        if (!$site && access::can_switch()) {
            // A dashboard a person makes for themselves is the one they go on using.
            (new resolver())->choose((int) $USER->id, $dashboard);
        }
        $next = new moodle_url('/local/multidash/view.php', ['id' => $dashboard->id, 'edit' => 1, 'sesskey' => sesskey()]);
        $message = get_string('notice_created', 'local_multidash', $dashboard->display_name());
    } else {
        $dashboard = $manager->update($dashboard, $data);
        $next = $listurl;
        $message = get_string('notice_saved', 'local_multidash', $dashboard->display_name());
    }
    if ($canassign) {
        $everyone = !empty($data->everyone);
        $manager->assign($dashboard, new audience(
            $everyone,
            $everyone ? [] : (array) ($data->roleids ?? []),
            $everyone ? [] : (array) ($data->cohortids ?? []),
            $everyone ? [] : (array) ($data->userids ?? []),
        ));
    }
    redirect($next, $message, null, \core\output\notification::NOTIFY_SUCCESS);
}

echo $OUTPUT->header();
echo $OUTPUT->heading($title);
echo html_writer::start_div('lmd lmd-form');
$form->display();
echo html_writer::end_div();
echo $OUTPUT->footer();
