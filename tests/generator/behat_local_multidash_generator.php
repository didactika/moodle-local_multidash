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
 * The dashboards a Behat scenario can make with "the following "local_multidash > dashboards" exist".
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class behat_local_multidash_generator extends behat_generator_base {
    /**
     * What can be made: dashboards, with the people, roles and cohorts who get them and their blocks.
     *
     * @return array
     */
    protected function get_creatable_entities(): array {
        return [
            'dashboards' => [
                'singular' => 'dashboard',
                'datagenerator' => 'dashboard',
                'required' => ['name'],
                'switchids' => ['owner' => 'ownerid'],
            ],
        ];
    }

    /**
     * The id of the person a dashboard belongs to, from their username.
     *
     * @param string $username The username.
     * @return int
     */
    protected function get_owner_id(string $username): int {
        return $this->get_user_id($username);
    }
}
