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

use local_multidash\audience\audience;
use local_multidash\audience\type\cohort;
use local_multidash\audience\type\everyone;
use local_multidash\audience\type\role;
use local_multidash\audience\type\user;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\manager;

/**
 * Makes dashboards for the tests: of the site or of a person, given to whoever a test needs, with blocks.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class local_multidash_generator extends component_generator_base {
    /** @var int How many dashboards were made, to name them. */
    private int $count = 0;

    /**
     * Make a dashboard.
     *
     * @param array $data Its fields; ownerid makes it a dashboard of that person, everyone, roles, cohorts and users (ids, or
     * for Behat the shortname of a role, the idnumber of a cohort and the username of a person) say who can see it, blocks
     * are the blocks it gets, and standard starts it with the blocks of the standard dashboard instead of none.
     * @return dashboard
     */
    public function create_dashboard(array $data = []): dashboard {
        $this->count++;
        $ownerid = isset($data['ownerid']) ? (int) $data['ownerid'] : null;
        $fields = array_diff_key($data, array_flip(['ownerid', 'everyone', 'roles', 'cohorts', 'users', 'blocks', 'standard']));
        $record = (object) array_merge(['name' => 'Dashboard ' . $this->count], $fields);
        $manager = manager::instance();
        $start = empty($data['standard']) ? manager::START_EMPTY : manager::START_STANDARD;
        $dashboard = $manager->create($record, $ownerid, $start);

        if ($ownerid === null) {
            $audience = new audience([
                everyone::NAME => empty($data['everyone']) ? [] : [0],
                role::NAME => $this->ids($data['roles'] ?? [], 'role', 'shortname'),
                cohort::NAME => $this->ids($data['cohorts'] ?? [], 'cohort', 'idnumber'),
                user::NAME => $this->ids($data['users'] ?? [], 'user', 'username'),
            ]);
            $manager->assign($dashboard, $audience);
        }
        foreach ($this->values($data['blocks'] ?? []) as $block) {
            $this->add_block($dashboard, $block);
        }
        return $dashboard;
    }

    /**
     * The values of a field, given as a list or as a text with commas, as Behat writes them.
     *
     * @param array|string $values The values.
     * @return string[]
     */
    private function values(array|string $values): array {
        $list = is_array($values) ? $values : explode(',', $values);
        return array_values(array_filter(array_map(static fn($value): string => trim((string) $value), $list), 'strlen'));
    }

    /**
     * The ids of the roles, cohorts or people of a field, given as ids or by the field that names them.
     *
     * @param array|string $values Ids, or shortnames, idnumbers or usernames.
     * @param string $table The table they are in.
     * @param string $field The field that names them.
     * @return int[]
     */
    private function ids(array|string $values, string $table, string $field): array {
        global $DB;

        $ids = [];
        foreach ($this->values($values) as $value) {
            $ids[] = is_numeric($value) ? (int) $value : (int) $DB->get_field($table, 'id', [$field => $value], MUST_EXIST);
        }
        return $ids;
    }

    /**
     * Remove the dashboard of Moodle that the installation adds, for a test that is not about it and counts the dashboards
     * of the site.
     */
    public function remove_standard(): void {
        global $DB;

        $DB->delete_records(\local_multidash\dashboard\store::TABLE, ['standard' => 1]);
    }

    /**
     * Add a block to a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     * @param string $blockname The name of the block, such as html.
     * @param string $region The region; the first column when none is given.
     */
    public function add_block(dashboard $dashboard, string $blockname, string $region = ''): void {
        $region = $region ?: $dashboard->layout->first_region();
        $page = new moodle_page();
        $page->set_context($dashboard->context());
        $page->set_pagetype(block_pages::PAGETYPE);
        $page->set_subpage($dashboard->subpage());
        $page->set_url('/local/multidash/view.php', ['id' => $dashboard->id]);
        foreach ($dashboard->layout->regions() as $name) {
            $page->blocks->add_region($name);
        }
        $page->blocks->add_block($blockname, $region, 0, false, block_pages::PAGETYPE, $dashboard->subpage());
    }
}
