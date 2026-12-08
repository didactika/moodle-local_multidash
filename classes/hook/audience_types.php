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

namespace local_multidash\hook;

use local_multidash\audience\type\audience_type;

/**
 * Hook: another plugin adds kinds of audience the dashboards of the site can be given to, such as the members of a team of
 * that plugin. Its callback calls {@see self::add()} with one {@see audience_type} for each kind.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[\core\attribute\label('Add kinds of audience that dashboards of the site can be given to.')]
#[\core\attribute\tags('local_multidash')]
final class audience_types {
    /** @var audience_type[] The kinds added, by name. */
    private array $types = [];

    /**
     * Add a kind of audience. One whose name is already taken is left out.
     *
     * @param audience_type $type The kind of audience.
     */
    public function add(audience_type $type): void {
        $name = $type->name();
        if (!preg_match('/^[a-z][a-z0-9_]{0,39}$/', $name)) {
            debugging("The audience type '$name' has a name that cannot be kept; it is left out.", DEBUG_DEVELOPER);
            return;
        }
        $this->types[$name] ??= $type;
    }

    /**
     * The kinds added.
     *
     * @return audience_type[] By name.
     */
    public function get_types(): array {
        return $this->types;
    }
}
