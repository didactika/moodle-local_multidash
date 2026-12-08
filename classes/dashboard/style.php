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
 * The looks a dashboard can have, besides its arrangement: its header, how its blocks are drawn, how close they sit, the
 * colour that marks it and how wide it is. Every colour is one of the theme, so a dashboard follows the theme of the site.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class style {
    /** @var array[] The values of each property; the first one is the value of a new dashboard. */
    public const PROPERTIES = [
        'header' => ['plain', 'banner', 'none'],
        'surface' => ['theme', 'outlined', 'elevated', 'flat', 'accent'],
        'density' => ['comfortable', 'compact'],
        'accent' => ['primary', 'secondary', 'success', 'info', 'warning', 'danger'],
        'width' => ['full', 'limited'],
    ];

    /**
     * The value of a property that exists: the one asked for, or the one of a new dashboard.
     *
     * @param string $property Name of the property.
     * @param string|null $value Value asked for.
     * @return string
     */
    public static function clean(string $property, ?string $value): string {
        $values = self::PROPERTIES[$property];
        return $value !== null && in_array($value, $values, true) ? $value : $values[0];
    }

    /**
     * The values of a property with what people call them.
     *
     * @param string $property Name of the property.
     * @return string[] Label by value.
     */
    public static function options(string $property): array {
        $options = [];
        foreach (self::PROPERTIES[$property] as $value) {
            $options[$value] = get_string($property . '_' . $value, 'local_multidash');
        }
        return $options;
    }
}
