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

namespace local_multidash;

use local_multidash\dashboard\dashboard;

/**
 * What a person may do with dashboards, in one place: every page, form and web service asks here.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class access {
    /** @var string The dashboards of the site. */
    public const SCOPE_SITE = 'site';

    /** @var string The dashboards a person made for themselves. */
    public const SCOPE_OWN = 'own';

    /** @var string Every dashboard, of the site and of every person. */
    public const SCOPE_ALL = 'all';

    /**
     * Whether a person may use the dashboards they are given.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_view(?int $userid = null): bool {
        return self::has('local/multidash:view', $userid);
    }

    /**
     * Whether a person may choose among the dashboards they can use.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_switch(?int $userid = null): bool {
        return self::has('local/multidash:switch', $userid);
    }

    /**
     * Whether a person may create, change and delete dashboards of their own.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_manage_own(?int $userid = null): bool {
        return self::has('local/multidash:manageown', $userid) && self::can_view($userid);
    }

    /**
     * Whether a person may create, change and delete the dashboards of the site.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_manage_site(?int $userid = null): bool {
        return self::has('local/multidash:managesite', $userid);
    }

    /**
     * Whether a person may say who gets each dashboard of the site.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_assign(?int $userid = null): bool {
        return self::has('local/multidash:assign', $userid);
    }

    /**
     * Whether a person may see and preview the dashboards of others, personal ones included, in the report of every
     * dashboard. It changes nothing by itself.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_view_others(?int $userid = null): bool {
        return self::has('local/multidash:viewothers', $userid);
    }

    /**
     * Whether a person may look at a dashboard they are not given: to change it, or to look after it from the report.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_preview(dashboard $dashboard, ?int $userid = null): bool {
        return self::can_edit($dashboard, $userid) || self::can_view_others($userid);
    }

    /**
     * Whether a person may delete a dashboard: whoever may change it and, for the personal dashboard of someone else,
     * whoever both sees the dashboards of others and manages the dashboards of the site.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_delete(dashboard $dashboard, ?int $userid = null): bool {
        if ($dashboard->is_standard()) {
            return false;
        }
        if (self::belongs_to_another($dashboard, $userid)) {
            return self::can_view_others($userid) && self::can_manage_site($userid);
        }
        return self::can_edit($dashboard, $userid);
    }

    /**
     * Whether a person may work with the dashboards of a scope: the ones of the site, their own, or all of them.
     *
     * @param string $scope One of the SCOPE constants.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_manage_scope(string $scope, ?int $userid = null): bool {
        return match ($scope) {
            self::SCOPE_SITE => self::can_manage_site($userid),
            self::SCOPE_ALL => self::can_view_others($userid),
            default => self::can_manage_own($userid),
        };
    }

    /**
     * The capability that opens the dashboards of a scope.
     *
     * @param string $scope One of the SCOPE constants.
     * @return string
     */
    public static function scope_capability(string $scope): string {
        return match ($scope) {
            self::SCOPE_SITE => 'local/multidash:managesite',
            self::SCOPE_ALL => 'local/multidash:viewothers',
            default => 'local/multidash:manageown',
        };
    }

    /**
     * Stop unless the person may open the list of a scope and work in it: the capability of the scope and, for their own
     * dashboards, using dashboards too.
     *
     * @param string $scope One of the SCOPE constants.
     * @throws \required_capability_exception When they may not.
     */
    public static function require_scope(string $scope): void {
        $context = \context_system::instance();
        require_capability(self::scope_capability($scope), $context);
        if ($scope === self::SCOPE_OWN) {
            require_capability('local/multidash:view', $context);
        }
    }

    /**
     * Whether a person may import dashboards from a file into a list: the dashboards of the site or their own. The file
     * brings blocks with their settings and texts, so importing has a capability of its own.
     *
     * @param string $scope One of the SCOPE constants.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_import(string $scope, ?int $userid = null): bool {
        return $scope !== self::SCOPE_ALL && self::can_manage_scope($scope, $userid)
            && has_capability('local/multidash:import', \context_system::instance(), $userid);
    }

    /**
     * Stop whoever may not import dashboards into a list.
     *
     * @param string $scope One of the SCOPE constants.
     */
    public static function require_import(string $scope): void {
        if (!self::can_import($scope)) {
            throw new \required_capability_exception(\context_system::instance(), 'local/multidash:import', 'nopermissions', '');
        }
    }

    /**
     * Whether a person may export a dashboard to a file: whoever may change it, but not the one of Moodle.
     *
     * @param dashboard $dashboard The dashboard.
     * @return bool
     */
    public static function can_export(dashboard $dashboard): bool {
        return !$dashboard->is_standard() && self::can_edit($dashboard);
    }

    /**
     * A scope that exists: the one asked for, or the dashboards of the site.
     *
     * @param string $scope The scope asked for.
     * @return string
     */
    public static function clean_scope(string $scope): string {
        return in_array($scope, [self::SCOPE_OWN, self::SCOPE_ALL], true) ? $scope : self::SCOPE_SITE;
    }

    /**
     * Whether a person may change a dashboard, its blocks included, or remove it.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_edit(dashboard $dashboard, ?int $userid = null): bool {
        if ($dashboard->is_standard()) {
            // The dashboard of Moodle is changed with the editing of Moodle.
            return false;
        }
        if ($dashboard->is_site()) {
            // The dashboards of the site belong to nobody: whoever manages them changes any of them.
            return self::can_manage_site($userid);
        }
        return !self::belongs_to_another($dashboard, $userid) && self::can_manage_own($userid);
    }

    /**
     * Whether a person may enable, disable or move a dashboard in its list: whoever may change it and, for the dashboard of
     * Moodle, whoever manages the dashboards of the site.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_order(dashboard $dashboard, ?int $userid = null): bool {
        return $dashboard->is_standard() ? self::can_manage_site($userid) : self::can_edit($dashboard, $userid);
    }

    /**
     * Whether a person may enable or disable a dashboard: only the dashboards of the site are, by whoever may order them.
     * A dashboard of one's own is always enabled.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_toggle(dashboard $dashboard, ?int $userid = null): bool {
        return $dashboard->is_site() && self::can_order($dashboard, $userid);
    }

    /**
     * Stop unless the person may change a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @throws \required_capability_exception When they may not.
     */
    public static function require_edit(dashboard $dashboard): void {
        if (!self::can_edit($dashboard)) {
            throw new \required_capability_exception(
                \context_system::instance(),
                self::editing_capability($dashboard),
                'nopermissions',
                ''
            );
        }
    }

    /**
     * Stop unless the person may enable, disable or move a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @throws \required_capability_exception When they may not.
     */
    public static function require_order(dashboard $dashboard): void {
        if (!self::can_order($dashboard)) {
            self::require_edit($dashboard);
        }
    }

    /**
     * Stop unless the person may delete a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @throws \required_capability_exception When they may not.
     */
    public static function require_delete(dashboard $dashboard): void {
        if (!self::can_delete($dashboard)) {
            throw new \required_capability_exception(
                \context_system::instance(),
                self::deleting_capability($dashboard),
                'nopermissions',
                ''
            );
        }
    }

    /**
     * The capability that lets a person change a dashboard and its blocks.
     *
     * @param dashboard $dashboard The dashboard.
     * @return string
     */
    public static function editing_capability(dashboard $dashboard): string {
        return $dashboard->is_site() ? 'local/multidash:managesite' : 'local/multidash:manageown';
    }

    /**
     * The capability a person deletes a dashboard with: the one that changes it or, for the personal dashboard of someone
     * else, the first one they lack of the two it needs, seeing the dashboards of others and managing those of the site.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return string
     */
    public static function deleting_capability(dashboard $dashboard, ?int $userid = null): string {
        if (!self::belongs_to_another($dashboard, $userid)) {
            return self::editing_capability($dashboard);
        }
        return self::can_view_others($userid) ? 'local/multidash:managesite' : 'local/multidash:viewothers';
    }

    /**
     * The scope a dashboard belongs to.
     *
     * @param dashboard $dashboard The dashboard.
     * @return string One of the SCOPE constants.
     */
    public static function scope_of(dashboard $dashboard): string {
        return $dashboard->is_site() ? self::SCOPE_SITE : self::SCOPE_OWN;
    }

    /**
     * Whether a dashboard is the personal dashboard of someone other than the person.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    private static function belongs_to_another(dashboard $dashboard, ?int $userid): bool {
        global $USER;

        return !$dashboard->is_site() && $dashboard->ownerid !== (int) ($userid ?? $USER->id);
    }

    /**
     * Whether a person has a capability of the plugin, which are all of the whole site.
     *
     * @param string $capability Name of the capability.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    private static function has(string $capability, ?int $userid): bool {
        return has_capability($capability, \context_system::instance(), $userid);
    }
}
