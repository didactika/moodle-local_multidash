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
 * A dashboard: the one the person is using or, with an id, one they can use or change.
 *
 * The page is a page of blocks of Moodle with the page type of its dashboard, so the blocks made for it can be added, and
 * with one block region for each column of the arrangement of the dashboard.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\audience\resolver;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\store;
use local_multidash\hook_callbacks;
use local_multidash\output\view_page;

require_once(__DIR__ . '/../../config.php');

$id = optional_param('id', 0, PARAM_INT);
$choose = optional_param('choose', 0, PARAM_BOOL);
$edit = optional_param('edit', null, PARAM_BOOL);

require_login(null, false);
if (isguestuser()) {
    redirect(new moodle_url('/'));
}
require_capability('local/multidash:view', context_system::instance());

$resolver = new resolver();
$home = new moodle_url('/local/multidash/view.php');

if ($id) {
    $dashboard = (new store())->find($id);
    $usable = $dashboard !== null && $resolver->is_available($dashboard, (int) $USER->id);
    if ($dashboard === null || (!$usable && !access::can_edit($dashboard))) {
        throw new moodle_exception('error_notavailable', 'local_multidash', $home);
    }
    if ($choose) {
        require_sesskey();
        require_capability('local/multidash:switch', context_system::instance());
        $resolver->choose((int) $USER->id, $dashboard);
        redirect($home);
    }
} else {
    $dashboard = $resolver->current((int) $USER->id);
    if ($dashboard === null) {
        redirect(new moodle_url('/my/index.php', [hook_callbacks::STANDARD_PARAM => 1]));
    }
    $usable = true;
}

$url = new moodle_url('/local/multidash/view.php', $id ? ['id' => $dashboard->id] : []);
$PAGE->set_context($dashboard->context());
$PAGE->set_url($url);
$PAGE->set_pagelayout('mydashboard');
$PAGE->set_pagetype(block_pages::PAGETYPE);
$PAGE->set_subpage($dashboard->subpage());
$PAGE->set_blocks_editing_capability(access::editing_capability($dashboard));
$PAGE->set_title($dashboard->display_name());
$PAGE->set_heading($dashboard->display_name());
$PAGE->set_primary_active_tab('myhome');
if ($dashboard->width === 'limited') {
    $PAGE->add_body_class('limitedwidth');
}
foreach (layout::regions($dashboard->layout) as $region) {
    $PAGE->blocks->add_region($region);
}
// The theme names its own default region when it starts; the first column takes its place, so a block whose region is
// not in this arrangement is shown there and not in the drawer.
$PAGE->initialise_theme_and_output();
$PAGE->blocks->set_default_region(layout::MAIN);

if (access::can_edit($dashboard) && $PAGE->user_allowed_editing()) {
    if ($edit !== null && confirm_sesskey()) {
        $USER->editing = $edit;
        redirect($url);
    }
    if (!$PAGE->theme->haseditswitch) {
        $editing = $PAGE->user_is_editing();
        $PAGE->set_button($OUTPUT->single_button(
            new moodle_url($url, ['edit' => $editing ? 0 : 1, 'sesskey' => sesskey()]),
            get_string($editing ? 'turneditingoff' : 'turneditingon')
        ));
    }
}

echo $OUTPUT->header();
// Written on the page and not queued in the session, so the actions on the blocks, which come back here through a
// redirect, do not show it twice.
if (!$usable) {
    echo $OUTPUT->notification(get_string('preview_notice', 'local_multidash'), \core\output\notification::NOTIFY_INFO);
}
echo $OUTPUT->render_from_template(
    'local_multidash/view/page',
    (new view_page($dashboard, $resolver))->export_for_template($OUTPUT)
);
echo $OUTPUT->footer();
