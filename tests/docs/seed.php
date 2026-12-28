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
 * Example data of the documentation captures. It creates accounts, roles, cohorts, courses and dashboards with invented
 * names, and it can run again: the dashboards it or the recipes made are made anew.
 *
 * Options: --fold turns on folding of sections, --remove deletes the example data.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

define('CLI_SCRIPT', true);

require(__DIR__ . '/../../../../config.php');
require_once($CFG->libdir . '/clilib.php');
require_once($CFG->libdir . '/testing/generator/lib.php');
require_once($CFG->dirroot . '/cohort/lib.php');
require_once($CFG->dirroot . '/user/lib.php');
require_once($CFG->dirroot . '/course/lib.php');

use local_multidash\audience\audience;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;

[$options] = cli_get_params(['fold' => false, 'remove' => false]);

\core\session\manager::set_user(get_admin());

$generator = new testing_data_generator();
$manager = manager::instance();
$store = new store();
$system = context_system::instance();

$people = [
    'mdadmin' => ['Marta', 'Quiroga'],
    'mdmanager' => ['Noelia', 'Serrat'],
    'mdteacher' => ['Lucas', 'Ferrand'],
    'mdstudent' => ['Iker', 'Valdemoro'],
];
$ids = [];
foreach ($people as $username => $unused) {
    $ids[$username] = (int) $DB->get_field('user', 'id', ['username' => $username, 'deleted' => 0]);
}

$clear = static function () use ($DB, $manager, $store, &$ids): void {
    $mine = array_values(array_filter($ids));
    if (!$mine) {
        return;
    }
    [$insql, $params] = $DB->get_in_or_equal($mine, SQL_PARAMS_NAMED);
    $records = $DB->get_fieldset_select(store::TABLE, 'id', "standard = 0 AND (ownerid $insql)", $params);
    [$insql, $params] = $DB->get_in_or_equal($mine, SQL_PARAMS_NAMED);
    $records = array_merge($records, $DB->get_fieldset_select(store::TABLE, 'id', "ownerid IS NULL AND standard = 0 AND usermodified $insql", $params));
    foreach ($records as $id) {
        $manager->delete($store->get((int) $id));
    }
    foreach ($mine as $userid) {
        foreach (['local_multidash_current', 'local_multidash_remember', 'local_multidash_collapsed'] as $preference) {
            unset_user_preference($preference, $userid);
        }
    }
};
$clear();

$standard = $store->ensure_standard();

if ($options['remove']) {
    $manager->move($standard, -100);
    set_config('collapsiblesections', 0, 'local_multidash');
    foreach (array_filter($ids) as $userid) {
        delete_user($DB->get_record('user', ['id' => $userid], '*', MUST_EXIST));
    }
    foreach (['mdauthor', 'mdsiteadmin'] as $shortname) {
        if ($roleid = $DB->get_field('role', 'id', ['shortname' => $shortname])) {
            delete_role($roleid);
        }
    }
    foreach (['md-northfield', 'md-alumni'] as $idnumber) {
        if ($cohort = $DB->get_record('cohort', ['idnumber' => $idnumber])) {
            cohort_delete_cohort($cohort);
        }
    }
    foreach (['MD-CITY', 'MD-FIELD'] as $shortname) {
        if ($course = $DB->get_record('course', ['shortname' => $shortname])) {
            delete_course($course, false);
        }
    }
    cli_writeln('Example data removed.');
    exit(0);
}

$password = getenv('DOCS_PASSWORD');
if (!$password) {
    cli_error('Set DOCS_PASSWORD with the password of the example accounts.');
}

foreach ($people as $username => [$firstname, $lastname]) {
    if (!$ids[$username]) {
        $ids[$username] = (int) $generator->create_user([
            'username' => $username,
            'firstname' => $firstname,
            'lastname' => $lastname,
            'email' => $username . '@example.com',
            'password' => $password,
            'lang' => 'en',
        ])->id;
    }
}

$role = static function (string $shortname, string $name, array $capabilities) use ($DB, $system): int {
    $roleid = (int) $DB->get_field('role', 'id', ['shortname' => $shortname]);
    if (!$roleid) {
        $roleid = create_role($name, $shortname, '');
        set_role_contextlevels($roleid, [CONTEXT_SYSTEM]);
    }
    foreach ($capabilities as $capability) {
        assign_capability($capability, CAP_ALLOW, $roleid, $system->id, true);
    }
    return $roleid;
};
$managerrole = (int) $DB->get_field('role', 'id', ['shortname' => 'manager'], MUST_EXIST);
role_assign($managerrole, $ids['mdmanager'], $system->id);
role_assign($managerrole, $ids['mdadmin'], $system->id);
role_assign($role('mdsiteadmin', 'Documentation site administrator', ['moodle/site:config']), $ids['mdadmin'], $system->id);
role_assign($role('mdauthor', 'Dashboard author', ['local/multidash:manageown']), $ids['mdstudent'], $system->id);

$cohorts = [];
foreach (['md-northfield' => 'Northfield programme 2026', 'md-alumni' => 'Northfield alumni'] as $idnumber => $name) {
    $cohorts[$idnumber] = (int) $DB->get_field('cohort', 'id', ['idnumber' => $idnumber])
        ?: (int) $generator->create_cohort(['name' => $name, 'idnumber' => $idnumber])->id;
}
foreach (['mdstudent', 'mdteacher', 'mdmanager'] as $username) {
    cohort_add_member($cohorts['md-northfield'], $ids[$username]);
}

foreach (['MD-CITY' => 'Sustainable Cities', 'MD-FIELD' => 'Field Research Methods'] as $shortname => $fullname) {
    if ($DB->record_exists('course', ['shortname' => $shortname])) {
        continue;
    }
    $course = $generator->create_course(['shortname' => $shortname, 'fullname' => $fullname, 'startdate' => time() - WEEKSECS]);
    $generator->enrol_user($ids['mdstudent'], $course->id, 'student');
    $generator->enrol_user($ids['mdteacher'], $course->id, 'editingteacher');
    $generator->enrol_user($ids['mdmanager'], $course->id, 'editingteacher');
}

$city = $DB->get_field('course', 'id', ['shortname' => 'MD-CITY'], MUST_EXIST);
if (!$DB->record_exists('assign', ['course' => $city])) {
    $generator->create_module('assign', [
        'course' => $city,
        'name' => 'Neighborhood survey',
        'duedate' => time() + 5 * DAYSECS,
    ]);
}

\core\session\manager::set_user(get_complete_user_data('id', $ids['mdmanager']));

$blocks = new block_pages();
$make = static function (string $name, string $description, ?int $ownerid, array $widths, array $contents, bool $welcome, bool $enabled) use ($manager, $blocks): dashboard {
    $dashboard = $manager->create((object) [
        'name' => $name,
        'description' => "<p>$description</p>",
        'descriptionformat' => FORMAT_HTML,
        'enabled' => $enabled,
    ], $ownerid, manager::START_EMPTY);
    $dashboard = $manager->set_sections($dashboard, array_map(static fn(array $columns): array => ['id' => '', 'widths' => $columns], $widths));
    if ($welcome) {
        $blocks->add_welcome($dashboard);
    }
    foreach ($contents as $weight => [$block, $section, $column]) {
        $region = $section === null ? 'side-pre' : $dashboard->layout->sections[$section]->region($column);
        $blocks->add($dashboard, $block, $region, $weight, true, null);
    }
    return $dashboard;
};

$study = $make('Study', 'Your courses and what is due.', null, [[12], [8, 4]],
    [['myoverview', 1, 0], ['timeline', 1, 1], ['calendar_upcoming', null, 0]], true, true);
$teaching = $make('Teaching', 'The courses you teach and what needs grading.', null, [[6, 6]],
    [['myoverview', 0, 0], ['timeline', 0, 1]], false, true);
$make('Scholarships', 'Calls, dates and documents.', null, [[12]], [['calendar_upcoming', 0, 0]], true, false);
$campus = $make('Campus', 'News and events of the campus.', null, [[8, 4]],
    [['calendar_month', 0, 0], ['calendar_upcoming', 0, 1]], false, true);
$make('My week', 'What I plan to finish this week.', $ids['mdstudent'], [[6, 6]],
    [['timeline', 0, 0], ['calendar_month', 0, 1]], false, true);

$manager->assign($study, new audience(['cohort' => [$cohorts['md-northfield']]]));
$manager->assign($teaching, new audience(['user' => [$ids['mdteacher'], $ids['mdmanager']]]));
$manager->assign($campus, new audience(['cohort' => [$cohorts['md-northfield'], $cohorts['md-alumni']]]));

$manager->move($standard, 100);
set_config('collapsiblesections', $options['fold'] ? 1 : 0, 'local_multidash');

$storage = get_file_storage();
foreach (['mdmanager'] as $username) {
    $record = [
        'contextid' => context_user::instance($ids[$username])->id,
        'component' => 'user',
        'filearea' => 'private',
        'itemid' => 0,
        'filepath' => '/',
        'filename' => 'dashboards-example.json',
    ];
    if (!$storage->file_exists(...array_values($record))) {
        $storage->create_file_from_pathname($record, __DIR__ . '/dashboards-example.json.dist');
    }
}

cli_writeln("Example data ready. Study is dashboard {$study->id}.");
