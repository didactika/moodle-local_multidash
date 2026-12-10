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

namespace local_multidash\audience\type;

use local_multidash\hook\audience_types;

/**
 * Every kind of audience: the ones of the plugin (everyone, role, cohort, person) and the ones other plugins add through the
 * hook {@see audience_types}. They are gathered once per request.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class registry {
    /** @var audience_type[]|null The kinds, by name, once gathered. */
    private static ?array $types = null;

    /**
     * Every kind of audience, in the order they are offered.
     *
     * @return audience_type[] By name.
     */
    public static function types(): array {
        if (self::$types === null) {
            $hook = new audience_types();
            foreach ([new everyone(), new role(), new cohort(), new user()] as $type) {
                $hook->add($type);
            }
            \core\di::get(\core\hook\manager::class)->dispatch($hook);
            self::$types = $hook->get_types();
        }
        return self::$types;
    }

    /**
     * One kind of audience.
     *
     * @param string $name Its name.
     * @return audience_type|null Null when no plugin offers it any more.
     */
    public static function get(string $name): ?audience_type {
        return self::types()[$name] ?? null;
    }

    /**
     * Gather the kinds again, after a plugin was installed or in a test.
     */
    public static function reset(): void {
        self::$types = null;
    }
}
