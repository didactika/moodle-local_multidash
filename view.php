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
 * with one block region for each part of its layout. Whoever may preview a dashboard they are not given sees it with a
 * notice; whoever may change it changes it in edit mode.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use core\output\notification;
use local_multidash\access;
use local_multidash\audience\resolver;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\store;
use local_multidash\output\view_page;
use local_multidash\preferences;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->dirroot . '/my/lib.php');

$id = optional_param('id', 0, PARAM_INT);
$choose = optional_param('choose', 0, PARAM_BOOL);
$edit = optional_param('edit', null, PARAM_BOOL);
$remember = optional_param('remember', null, PARAM_BOOL);

require_login(null, false);
if (isguestuser()) {
    redirect(new moodle_url('/'));
}
require_capability('local/multidash:view', context_system::instance());

$resolver = new resolver();
$home = new moodle_url('/local/multidash/view.php');

if ($remember !== null && preferences::site_remembers()) {
    // The switch of the menu saves without leaving the page; this is its way without JavaScript.
    require_sesskey();
    $resolver->remember((int) $USER->id, (bool) $remember);
    redirect(new moodle_url($home, $id ? ['id' => $id] : []));
}

if ($id) {
    $dashboard = (new store())->find($id);
    $usable = $dashboard !== null && $resolver->is_available($dashboard, (int) $USER->id);
    if ($dashboard === null || (!$usable && !access::can_preview($dashboard))) {
        // A link to a dashboard that is gone or not for this person, as an old bookmark, leads to the dashboard they have.
        redirect($home, get_string('error_notavailable', 'local_multidash'), null, notification::NOTIFY_WARNING);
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
        // Whoever has no dashboard here keeps the dashboard of Moodle, which does not send them back.
        redirect(new moodle_url('/my/index.php'));
    }
    $usable = true;
}
if ($dashboard->is_standard()) {
    // The dashboard of Moodle is Moodle's own page, drawn and edited by Moodle. Asked for by its id, it is shown whatever the
    // person uses; as the one they use, it is the plain dashboard of Moodle, which looks again at what they use each time it
    // is opened, so a change in the order of the dashboards is seen on the next visit.
    redirect($id ? $dashboard::standard_url() : new moodle_url('/my/index.php'));
}

$url = new moodle_url('/local/multidash/view.php', $id ? ['id' => $dashboard->id] : []);
$PAGE->set_context($dashboard->context());
$PAGE->set_url($url);
// The layout of the dashboard of Moodle has the block drawer; the base layout has no block region of the theme.
$PAGE->set_pagelayout($dashboard->layout->drawer ? 'mydashboard' : 'base');
$PAGE->set_pagetype(block_pages::PAGETYPE);
$PAGE->set_subpage($dashboard->subpage());
$view = new view_page($dashboard, $resolver, $usable);
$view->set_up_blocks($PAGE);
$PAGE->set_title($dashboard->display_name());
$PAGE->set_heading($dashboard->showtitle ? $dashboard->display_name() : '');
$PAGE->set_primary_active_tab('myhome');
// The page type is the one of the blocks of dashboards, so the class of the pages of the plugin, which its dialogs are styled by,
// is added by hand.
$PAGE->add_body_class('path-local-multidash');
if ($dashboard->layout->width === 'limited') {
    $PAGE->add_body_class('limitedwidth');
}
$widthclass = view_page::width_class($dashboard);
if ($widthclass !== null) {
    $PAGE->add_body_class($widthclass);
}
foreach ($view->regions() as $region) {
    $PAGE->blocks->add_region($region);
}
// The theme names its own default region when it starts, where a block whose region the page does not have is shown. With the
// drawer that is the drawer, as on the dashboard of Moodle, which keeps some blocks in a region the theme may not have, such
// as side-post; without it, the first column takes its place, so the blocks of the drawer are shown there.
$PAGE->initialise_theme_and_output();
if (!$dashboard->layout->drawer) {
    $PAGE->blocks->set_default_region($dashboard->layout->first_region());
}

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

// The menu to change to another dashboard, or in edit mode the icons that change it, go in the header of the page, on the
// line of the title.
foreach ([$view->menu_html($OUTPUT), $view->actions_html($OUTPUT)] as $action) {
    if ($action !== '') {
        $PAGE->add_header_action($action);
    }
}

// A theme with a block drawer draws it, in edit mode, only to hold its own "Add a block" button. Without the drawer each
// section has that button, so the theme's one is not offered while the header is drawn and the drawer stays away, as it
// does out of edit mode. The blocks of the first column are made first, while the theme still places the button itself, so
// Moodle does not add its older "Add a block" block there.
$hidedrawer = !$dashboard->layout->drawer && $PAGE->user_is_editing() && isset($PAGE->theme->addblockposition);
$addblockposition = $hidedrawer ? $PAGE->theme->addblockposition : null;
if ($hidedrawer) {
    $PAGE->blocks->load_blocks();
    $PAGE->blocks->ensure_content_created($PAGE->blocks->get_default_region(), $OUTPUT);
    unset($PAGE->theme->addblockposition);
}
echo $OUTPUT->header();
if ($hidedrawer) {
    $PAGE->theme->addblockposition = $addblockposition;
}
// Written on the page and not queued in the session, so the actions on the blocks, which come back here through a
// redirect, do not show it twice.
if (!$usable && !$view->editing()) {
    echo $OUTPUT->notification(get_string('preview_notice', 'local_multidash'), \core\output\notification::NOTIFY_INFO);
}
echo $OUTPUT->render_from_template(
    'local_multidash/view/page',
    $view->export_for_template($OUTPUT)
);
if (preferences::collapsible() && !$view->editing()) {
    echo html_writer::react_component('@moodle/lms/local_multidash/FoldSections', [
        'id' => $dashboard->id,
        'preference' => preferences::COLLAPSED,
        'folded' => (object) preferences::read_collapsed((string) get_user_preferences(preferences::COLLAPSED, '')),
    ]);
}
echo $OUTPUT->footer();
