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

/**
 * What the plugin keeps for each person, as user preferences, and the settings of the site that allow it.
 *
 * The dashboard a person changes to is remembered for the next time they come back when the site allows it and they have not
 * turned it off; otherwise it lasts only as long as their session. The sections a person folds stay folded only while the
 * site lets sections be folded: when it stops, what was folded is ignored and every section is open, with nothing to fold.
 *
 * Every preference is declared to Moodle in {@see local_multidash_user_preferences()}, so the web services of Moodle for
 * user preferences read and change them too; the ones of a feature the site turned off are not declared.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class preferences {
    /** @var string The user preference that keeps the dashboard a person chose. */
    public const CURRENT = 'local_multidash_current';

    /** @var string The user preference that says whether the dashboard a person chooses is remembered. */
    public const REMEMBER = 'local_multidash_remember';

    /** @var string The user preference that keeps the sections a person folded, by dashboard. */
    public const COLLAPSED = 'local_multidash_collapsed';

    /** @var int The longest a preference of Moodle can be. */
    private const MAX_LENGTH = 1333;

    /**
     * Whether the site remembers the dashboard people choose.
     *
     * @return bool
     */
    public static function site_remembers(): bool {
        return (bool) get_config('local_multidash', 'remembercurrent');
    }

    /**
     * Whether the dashboard a person chooses is remembered for the next time they come back.
     *
     * @param int $userid Id of the person.
     * @return bool
     */
    public static function remembers(int $userid): bool {
        return self::site_remembers() && (bool) get_user_preferences(self::REMEMBER, 1, $userid);
    }

    /**
     * Whether the site lets people fold the sections of a dashboard.
     *
     * @return bool
     */
    public static function collapsible(): bool {
        return (bool) get_config('local_multidash', 'collapsiblesections');
    }

    /**
     * The sections of a dashboard a person folded; none while the site does not let sections be folded.
     *
     * @param int $dashboardid Id of the dashboard.
     * @param int $userid Id of the person.
     * @return string[] Ids of the sections.
     */
    public static function collapsed(int $dashboardid, int $userid): array {
        if (!self::collapsible()) {
            return [];
        }
        $folded = self::read_collapsed((string) get_user_preferences(self::COLLAPSED, '', $userid));
        return $folded[$dashboardid] ?? [];
    }

    /**
     * The sections folded by dashboard, read from the text of the preference; anything that is not one is left out.
     *
     * @param string $value The text: a JSON object of lists of ids of sections by id of dashboard.
     * @return array[] Ids of the sections, by id of dashboard.
     */
    public static function read_collapsed(string $value): array {
        $decoded = json_decode($value, true);
        $folded = [];
        foreach (is_array($decoded) ? $decoded : [] as $dashboardid => $sections) {
            if (is_numeric($dashboardid) && is_array($sections)) {
                $ids = array_values(array_filter($sections, static fn($id): bool => is_string($id)
                    && preg_match('/^[a-z0-9]{1,16}$/', $id)));
                if ($ids) {
                    $folded[(int) $dashboardid] = $ids;
                }
            }
        }
        return $folded;
    }

    /**
     * The declarations of the preferences for Moodle, only of the features the site has on.
     *
     * @return array[] The preferences, by name.
     */
    public static function definitions(): array {
        $own = [\core_user::class, 'is_current_user'];
        $definitions = [
            self::CURRENT => ['type' => PARAM_INT, 'null' => NULL_NOT_ALLOWED, 'default' => 0, 'permissioncallback' => $own],
        ];
        if (self::site_remembers()) {
            $definitions[self::REMEMBER] = ['type' => PARAM_BOOL, 'null' => NULL_NOT_ALLOWED, 'default' => 1,
                'permissioncallback' => $own];
        }
        if (self::collapsible()) {
            $definitions[self::COLLAPSED] = [
                'type' => PARAM_NOTAGS,
                'null' => NULL_ALLOWED,
                'default' => null,
                'permissioncallback' => $own,
                'cleancallback' => static fn($value): ?string => self::clean_collapsed((string) $value),
            ];
        }
        return $definitions;
    }

    /**
     * The text of the preference of folded sections as it is kept: only what it can hold, and never longer than a preference
     * of Moodle, which the oldest dashboards leave first.
     *
     * @param string $value The text sent.
     * @return string|null Null when nothing is folded.
     */
    public static function clean_collapsed(string $value): ?string {
        $folded = self::read_collapsed($value);
        while ($folded && strlen(json_encode($folded)) > self::MAX_LENGTH) {
            array_shift($folded);
        }
        return $folded ? json_encode($folded) : null;
    }
}
