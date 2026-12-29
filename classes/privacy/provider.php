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

namespace local_multidash\privacy;

use core_privacy\local\metadata\collection;
use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\contextlist;
use core_privacy\local\request\transform;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;
use local_multidash\audience\assignment_store;
use local_multidash\audience\resolver;
use local_multidash\audience\type\user;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;
use local_multidash\preferences;

/**
 * What the plugin keeps about people: the dashboards a person made (in their own context), who is given a dashboard of
 * the site by name and who last changed one (in the system context), and the dashboard each person chose.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class provider implements
    \core_privacy\local\metadata\provider,
    \core_privacy\local\request\core_userlist_provider,
    \core_privacy\local\request\plugin\provider,
    \core_privacy\local\request\user_preference_provider {
    /**
     * What is kept.
     *
     * @param collection $collection The list to add to.
     * @return collection
     */
    public static function get_metadata(collection $collection): collection {
        $collection->add_database_table('local_multidash_dash', [
            'name' => 'privacy:metadata:dash:name',
            'description' => 'privacy:metadata:dash:description',
            'ownerid' => 'privacy:metadata:dash:ownerid',
            'usermodified' => 'privacy:metadata:dash:usermodified',
            'timecreated' => 'privacy:metadata:dash:timecreated',
            'timemodified' => 'privacy:metadata:dash:timemodified',
        ], 'privacy:metadata:dash');
        $collection->add_database_table('local_multidash_assign', [
            'targetid' => 'privacy:metadata:assign:targetid',
            'dashboardid' => 'privacy:metadata:assign:dashboardid',
            'timecreated' => 'privacy:metadata:assign:timecreated',
        ], 'privacy:metadata:assign');
        $collection->add_user_preference(resolver::PREFERENCE, 'privacy:metadata:preference:current');
        $collection->add_user_preference(preferences::REMEMBER, 'privacy:metadata:preference:remember');
        $collection->add_user_preference(preferences::COLLAPSED, 'privacy:metadata:preference:collapsed');
        $collection->add_subsystem_link('core_message', [], 'privacy:metadata:core_message');
        return $collection;
    }

    /**
     * The contexts that hold something about a person.
     *
     * @param int $userid Id of the person.
     * @return contextlist
     */
    public static function get_contexts_for_userid(int $userid): contextlist {
        $contextlist = new contextlist();
        $contextlist->add_from_sql(
            "SELECT ctx.id
               FROM {context} ctx
               JOIN {" . store::TABLE . "} d ON d.ownerid = ctx.instanceid
              WHERE ctx.contextlevel = :level AND d.ownerid = :userid",
            ['level' => CONTEXT_USER, 'userid' => $userid]
        );
        $contextlist->add_from_sql(
            "SELECT ctx.id
               FROM {context} ctx
              WHERE ctx.contextlevel = :level
                AND (EXISTS (SELECT 1 FROM {" . assignment_store::TABLE . "} a
                              WHERE a.targettype = :byuser AND a.targetid = :givenuser)
                     OR EXISTS (SELECT 1 FROM {" . store::TABLE . "} d
                                 WHERE d.ownerid IS NULL AND d.usermodified = :modifier))",
            ['level' => CONTEXT_SYSTEM, 'byuser' => user::NAME, 'givenuser' => $userid, 'modifier' => $userid]
        );
        return $contextlist;
    }

    /**
     * The people a context holds something about.
     *
     * @param userlist $userlist The list to add to.
     */
    public static function get_users_in_context(userlist $userlist): void {
        $context = $userlist->get_context();
        if ($context->contextlevel == CONTEXT_USER) {
            $userlist->add_from_sql(
                'ownerid',
                "SELECT ownerid FROM {" . store::TABLE . "} WHERE ownerid = :userid",
                ['userid' => $context->instanceid]
            );
        } else if ($context->contextlevel == CONTEXT_SYSTEM) {
            $userlist->add_from_sql(
                'targetid',
                "SELECT targetid FROM {" . assignment_store::TABLE . "} WHERE targettype = :byuser",
                ['byuser' => user::NAME]
            );
            $userlist->add_from_sql('usermodified', "SELECT usermodified FROM {" . store::TABLE . "} WHERE ownerid IS NULL");
        }
    }

    /**
     * Give a person what is kept about them.
     *
     * @param approved_contextlist $contextlist The contexts to export.
     */
    public static function export_user_data(approved_contextlist $contextlist): void {
        global $DB;

        $userid = (int) $contextlist->get_user()->id;
        foreach ($contextlist->get_contexts() as $context) {
            if ($context->contextlevel == CONTEXT_USER && (int) $context->instanceid === $userid) {
                $rows = array_map([self::class, 'export_row'], array_values((new store())->owned_by($userid)));
                if ($rows) {
                    writer::with_context($context)->export_data(
                        [get_string('privacy:path:dashboards', 'local_multidash')],
                        (object) ['dashboards' => $rows]
                    );
                }
            } else if ($context->contextlevel == CONTEXT_SYSTEM) {
                $given = $DB->get_records_sql(
                    "SELECT d.*, a.timecreated AS timegiven
                       FROM {" . store::TABLE . "} d
                       JOIN {" . assignment_store::TABLE . "} a ON a.dashboardid = d.id
                      WHERE a.targettype = :byuser AND a.targetid = :userid",
                    ['byuser' => user::NAME, 'userid' => $userid]
                );
                if ($given) {
                    writer::with_context($context)->export_data([get_string('privacy:path:given', 'local_multidash')], (object) [
                        'dashboards' => array_values(array_map(static fn(\stdClass $record): array => [
                            'name' => format_string($record->name, true, ['context' => $context]),
                            'timegiven' => transform::datetime($record->timegiven),
                        ], $given)),
                    ]);
                }
                $changed = $DB->get_records_select(
                    store::TABLE,
                    'ownerid IS NULL AND usermodified = :userid',
                    ['userid' => $userid]
                );
                if ($changed) {
                    $rows = array_map(
                        static fn(\stdClass $record): array => self::export_row(dashboard::from_record($record)),
                        array_values($changed)
                    );
                    writer::with_context($context)->export_data(
                        [get_string('privacy:path:dashboards', 'local_multidash')],
                        (object) ['dashboards' => $rows]
                    );
                }
            }
        }
    }

    /**
     * Give a person the preferences kept about them.
     *
     * @param int $userid Id of the person.
     */
    public static function export_user_preferences(int $userid): void {
        $described = [
            resolver::PREFERENCE => 'privacy:metadata:preference:current',
            preferences::REMEMBER => 'privacy:metadata:preference:remember',
            preferences::COLLAPSED => 'privacy:metadata:preference:collapsed',
        ];
        foreach ($described as $name => $description) {
            $value = get_user_preferences($name, null, $userid);
            if ($value !== null) {
                writer::export_user_preference('local_multidash', $name, $value, get_string($description, 'local_multidash'));
            }
        }
    }

    /**
     * Remove what is kept about everyone in a context.
     *
     * @param \context $context The context.
     */
    public static function delete_data_for_all_users_in_context(\context $context): void {
        global $DB;

        if ($context->contextlevel == CONTEXT_USER) {
            self::delete_own((int) $context->instanceid);
        } else if ($context->contextlevel == CONTEXT_SYSTEM) {
            $DB->delete_records(assignment_store::TABLE, ['targettype' => user::NAME]);
            $DB->set_field_select(store::TABLE, 'usermodified', 0, 'ownerid IS NULL');
        }
    }

    /**
     * Remove what is kept about a person.
     *
     * @param approved_contextlist $contextlist The contexts to clear.
     */
    public static function delete_data_for_user(approved_contextlist $contextlist): void {
        $userid = (int) $contextlist->get_user()->id;
        foreach ($contextlist->get_contexts() as $context) {
            if ($context->contextlevel == CONTEXT_USER && (int) $context->instanceid === $userid) {
                self::delete_own($userid);
            } else if ($context->contextlevel == CONTEXT_SYSTEM) {
                self::forget_in_site($userid);
            }
        }
    }

    /**
     * Remove what is kept about some people in a context.
     *
     * @param approved_userlist $userlist The people and the context.
     */
    public static function delete_data_for_users(approved_userlist $userlist): void {
        $context = $userlist->get_context();
        foreach ($userlist->get_userids() as $userid) {
            if ($context->contextlevel == CONTEXT_USER && (int) $context->instanceid === (int) $userid) {
                self::delete_own((int) $userid);
            } else if ($context->contextlevel == CONTEXT_SYSTEM) {
                self::forget_in_site((int) $userid);
            }
        }
    }

    /**
     * Remove the dashboards a person made, with their blocks.
     *
     * @param int $userid Id of the person.
     */
    private static function delete_own(int $userid): void {
        $manager = manager::instance();
        foreach ((new store())->owned_by($userid) as $dashboard) {
            $manager->delete($dashboard);
        }
    }

    /**
     * Forget a person in the dashboards of the site: they are no longer given any by name, and the ones they changed no
     * longer say so.
     *
     * @param int $userid Id of the person.
     */
    private static function forget_in_site(int $userid): void {
        global $DB;

        (new assignment_store())->delete_target(user::NAME, $userid);
        $DB->set_field_select(
            store::TABLE,
            'usermodified',
            0,
            'ownerid IS NULL AND usermodified = :userid',
            ['userid' => $userid]
        );
    }

    /**
     * What is exported of a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @return array
     */
    private static function export_row(dashboard $dashboard): array {
        return [
            'name' => $dashboard->display_name(),
            'description' => $dashboard->display_description(),
            'timemodified' => transform::datetime($dashboard->timemodified),
        ];
    }
}
