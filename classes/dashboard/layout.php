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

namespace local_multidash\dashboard;

/**
 * The arrangements a dashboard can have.
 *
 * An arrangement is a list of rows and each row a list of columns. A column is a block region of the page, so Moodle keeps
 * the blocks of each one, and its weight says how much of the row it takes. The regions have the same names in every
 * arrangement, so the blocks stay where they were when a dashboard changes from one to another that has the region.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class layout {
    /** @var string The arrangement of a new dashboard. */
    public const DEFAULT = 'mainside';

    /** @var string The region across the top. */
    public const TOP = 'md-top';

    /** @var string The first column, which every arrangement has: blocks of a region that is gone are shown here. */
    public const MAIN = 'md-a';

    /** @var string The second column. */
    public const SECOND = 'md-b';

    /** @var string The third column. */
    public const THIRD = 'md-c';

    /** @var string The region across the bottom. */
    public const BOTTOM = 'md-bottom';

    /** @var array[] The rows of each arrangement, each one the weight of its regions. */
    private const LAYOUTS = [
        'single' => [[self::MAIN => 1]],
        'twoequal' => [[self::MAIN => 1, self::SECOND => 1]],
        'mainside' => [[self::MAIN => 2, self::SECOND => 1]],
        'sidemain' => [[self::MAIN => 1, self::SECOND => 2]],
        'three' => [[self::MAIN => 1, self::SECOND => 1, self::THIRD => 1]],
        'sidemainside' => [[self::MAIN => 1, self::SECOND => 2, self::THIRD => 1]],
        'toptwo' => [[self::TOP => 1], [self::MAIN => 1, self::SECOND => 1]],
        'topmainside' => [[self::TOP => 1], [self::MAIN => 2, self::SECOND => 1]],
        'topthree' => [[self::TOP => 1], [self::MAIN => 1, self::SECOND => 1, self::THIRD => 1]],
        'framed' => [[self::TOP => 1], [self::MAIN => 2, self::SECOND => 1], [self::BOTTOM => 1]],
    ];

    /**
     * The names of the arrangements, in the order they are offered.
     *
     * @return string[]
     */
    public static function keys(): array {
        return array_keys(self::LAYOUTS);
    }

    /**
     * Whether an arrangement exists.
     *
     * @param string $key Name of the arrangement.
     * @return bool
     */
    public static function exists(string $key): bool {
        return isset(self::LAYOUTS[$key]);
    }

    /**
     * The name of an arrangement that exists: the one asked for, or the one of a new dashboard.
     *
     * @param string|null $key Name asked for.
     * @return string
     */
    public static function clean(?string $key): string {
        return $key !== null && self::exists($key) ? $key : self::DEFAULT;
    }

    /**
     * The rows of an arrangement.
     *
     * @param string $key Name of the arrangement.
     * @return array[] One array per row, with the weight of each of its regions.
     */
    public static function rows(string $key): array {
        return self::LAYOUTS[self::clean($key)];
    }

    /**
     * The block regions of an arrangement, from the top left to the bottom right.
     *
     * @param string $key Name of the arrangement.
     * @return string[]
     */
    public static function regions(string $key): array {
        return array_merge(...array_map('array_keys', self::rows($key)));
    }

    /**
     * What people call an arrangement.
     *
     * @param string $key Name of the arrangement.
     * @return string
     */
    public static function label(string $key): string {
        return get_string('layout_' . self::clean($key), 'local_multidash');
    }

    /**
     * What people call a region.
     *
     * @param string $region Name of the region.
     * @return string
     */
    public static function region_label(string $region): string {
        return get_string('region_' . str_replace('-', '', $region), 'local_multidash');
    }
}
