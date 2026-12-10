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
 * Download dashboards as a file another site can import: one dashboard, or every dashboard of a list the person may change.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_multidash\access;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;
use local_multidash\exchange\exporter;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->libdir . '/filelib.php');

$id = optional_param('id', 0, PARAM_INT);
$scope = access::clean_scope(optional_param('scope', access::SCOPE_SITE, PARAM_ALPHA));

require_login(null, false);
require_sesskey();
$context = context_system::instance();

$store = new store();
if ($id) {
    $dashboards = [$store->get($id)];
} else {
    if ($scope === access::SCOPE_ALL) {
        throw new moodle_exception('error_notavailable', 'local_multidash');
    }
    require_capability(access::scope_capability($scope), $context);
    $dashboards = $scope === access::SCOPE_SITE ? $store->site_dashboards() : $store->owned_by((int) $USER->id);
}
$dashboards = array_values(array_filter($dashboards, [access::class, 'can_export']));
if (!$dashboards) {
    throw new moodle_exception('error_notavailable', 'local_multidash');
}

$exporter = new exporter();
send_file(
    json_encode($exporter->export($dashboards), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
    $exporter->filename($dashboards),
    0,
    0,
    true,
    true,
    'application/json'
);
