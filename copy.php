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
 * Make a copy of a dashboard the person can use as a dashboard of their own, and take them to it.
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

require_once(__DIR__ . '/../../config.php');

$id = required_param('id', PARAM_INT);

require_login(null, false);
require_sesskey();
$context = context_system::instance();
require_capability('local/multidash:manageown', $context);
require_capability('local/multidash:view', $context);

$PAGE->set_context($context);
$PAGE->set_url(new moodle_url('/local/multidash/copy.php', ['id' => $id]));

$dashboard = (new store())->get($id);
$resolver = new resolver();
if ($dashboard->is_standard() || (!$resolver->is_available($dashboard, (int) $USER->id) && !access::can_edit($dashboard))) {
    throw new moodle_exception('error_notavailable', 'local_multidash', new moodle_url('/local/multidash/view.php'));
}

$copy = manager::instance()->duplicate($dashboard, (int) $USER->id);
$resolver->reset();
if (access::can_switch()) {
    $resolver->choose((int) $USER->id, $copy);
}

redirect(
    new moodle_url('/local/multidash/view.php', ['id' => $copy->id]),
    get_string('notice_copied', 'local_multidash', $copy->display_name()),
    null,
    \core\output\notification::NOTIFY_SUCCESS
);
