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
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class access {
    /** @var string The dashboards of the site. */
    public const SCOPE_SITE = 'site';

    /** @var string The dashboards a person made for themselves. */
    public const SCOPE_OWN = 'own';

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
     * Whether a person may make dashboards of their own.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_create_own(?int $userid = null): bool {
        return self::has('local/multidash:createown', $userid) && self::can_view($userid);
    }

    /**
     * Whether a person may create, change and remove the dashboards of the site.
     *
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_manage(?int $userid = null): bool {
        return self::has('local/multidash:manage', $userid);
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
     * Whether a person may work with the dashboards of a scope: the ones of the site or their own.
     *
     * @param string $scope One of the SCOPE constants.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_manage_scope(string $scope, ?int $userid = null): bool {
        return $scope === self::SCOPE_SITE ? self::can_manage($userid) : self::can_create_own($userid);
    }

    /**
     * Whether a person may change a dashboard, its blocks included, or remove it.
     *
     * @param dashboard $dashboard The dashboard.
     * @param int|null $userid Id of the person; the one who is logged in when null.
     * @return bool
     */
    public static function can_edit(dashboard $dashboard, ?int $userid = null): bool {
        global $USER;

        if ($dashboard->is_site()) {
            return self::can_manage($userid);
        }
        return $dashboard->ownerid === (int) ($userid ?? $USER->id) && self::can_create_own($userid);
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
     * The capability that lets a person change a dashboard and its blocks.
     *
     * @param dashboard $dashboard The dashboard.
     * @return string
     */
    public static function editing_capability(dashboard $dashboard): string {
        return $dashboard->is_site() ? 'local/multidash:manage' : 'local/multidash:createown';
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
