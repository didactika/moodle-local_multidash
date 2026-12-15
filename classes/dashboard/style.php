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
 * The appearance of a dashboard, besides its layout: how its blocks are framed, how close they sit and the colour
 * that marks it. A colour of the theme follows the theme of the site: one of the colours of Bootstrap by its name, or any
 * colour the theme declares as a custom property, kept as var: and the name of the property. A custom colour, kept as # and
 * six hexadecimal digits in small letters, stays the same with every theme.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class style {
    /** @var array[] The values of each property; the first one is the value of a new dashboard. */
    public const PROPERTIES = [
        'surface' => ['theme', 'outlined', 'elevated', 'flat', 'accent'],
        'density' => ['comfortable', 'compact'],
        'accent' => ['primary', 'secondary', 'success', 'info', 'warning', 'danger'],
    ];

    /** @var string What a colour of the theme kept by the name of its custom property starts with. */
    public const VARIABLE_PREFIX = 'var:';

    /** @var string A custom colour: # and six hexadecimal digits. */
    public const CUSTOM = '/^#[0-9a-f]{6}$/i';

    /**
     * The value of a property that exists: the one asked for, or the one of a new dashboard.
     *
     * @param string $property Name of the property.
     * @param string|null $value Value asked for.
     * @return string
     */
    public static function clean(string $property, ?string $value): string {
        $values = self::PROPERTIES[$property];
        if ($property === 'accent' && $value !== null && self::variable($value) !== null) {
            return $value;
        }
        if ($property === 'accent' && $value !== null && preg_match(self::CUSTOM, $value)) {
            return strtolower($value);
        }
        return $value !== null && in_array($value, $values, true) ? $value : $values[0];
    }

    /**
     * The custom property a colour of the theme is kept by.
     *
     * @param string $value The colour kept, such as var:--bs-teal.
     * @return string|null The name of the property, such as --bs-teal, or null when the colour is one of Bootstrap by its name.
     */
    public static function variable(string $value): ?string {
        $name = substr($value, strlen(self::VARIABLE_PREFIX));
        return str_starts_with($value, self::VARIABLE_PREFIX) && preg_match('/^--[A-Za-z0-9_-]{1,64}$/', $name) ? $name : null;
    }

    /**
     * The colour of a dashboard as a value of CSS, for one that is not a colour of Bootstrap by its name: a colour of the theme
     * by its custom property, such as var(--bs-teal), or a custom colour, such as #1f6feb.
     *
     * @param string $value The colour kept.
     * @return string|null The value of CSS, or null for a colour of Bootstrap by its name.
     */
    public static function colour(string $value): ?string {
        $variable = self::variable($value);
        if ($variable !== null) {
            return 'var(' . $variable . ')';
        }
        return preg_match(self::CUSTOM, $value) ? strtolower($value) : null;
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
