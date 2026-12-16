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
 * The blocks of the dashboards: copying them from one page to another and removing them with their dashboard.
 *
 * The blocks are the ones of Moodle, kept in its own tables under the page type of the dashboard and the subpage of each
 * dashboard, so every block made for the dashboard of Moodle works here without knowing about this plugin.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class block_pages {
    /** @var string The page type of the dashboard of Moodle, which the blocks made for it ask for. */
    public const PAGETYPE = 'my-index';

    /**
     * Copy the blocks of a dashboard to another one.
     *
     * @param dashboard $from The dashboard that has the blocks.
     * @param dashboard $to The dashboard that gets a copy of them.
     * @return int How many blocks were copied.
     */
    public function copy(dashboard $from, dashboard $to): int {
        return $this->copy_page($from->context(), $from->subpage(), $to->context(), $to->subpage());
    }

    /**
     * Copy the blocks of the dashboard every person starts with in Moodle to a dashboard.
     *
     * @param dashboard $to The dashboard that gets a copy of them.
     * @return int How many blocks were copied.
     */
    public function copy_standard(dashboard $to): int {
        global $CFG, $DB;
        require_once($CFG->dirroot . '/my/lib.php');

        $page = $DB->get_record(
            'my_pages',
            ['userid' => null, 'name' => MY_PAGE_DEFAULT, 'private' => MY_PAGE_PRIVATE],
            'id',
            IGNORE_MULTIPLE
        );
        if (!$page) {
            return 0;
        }
        // The content goes to the first column and the blocks of the drawer stay in the drawer.
        $regions = ['content' => $to->layout->first_region()];
        return $this->copy_page(\context_system::instance(), (string) $page->id, $to->context(), $to->subpage(), $regions);
    }

    /**
     * Put a welcome text at the top of the first column of a dashboard: a Text block of Moodle, which is written with the
     * editor of the site and can be moved to any column like any other block.
     *
     * @param dashboard $to The dashboard.
     * @return bool Whether the block was added; it is not when the Text block is not installed or is disabled.
     */
    public function add_welcome(dashboard $to): bool {
        global $DB;

        if (!$DB->record_exists('block', ['name' => 'html', 'visible' => 1])) {
            return false;
        }
        $config = (object) [
            'title' => get_string('welcome_title', 'local_multidash'),
            'text' => get_string('welcome_text', 'local_multidash'),
            'format' => FORMAT_HTML,
        ];
        $now = time();
        $id = $DB->insert_record('block_instances', (object) [
            'blockname' => 'html',
            'parentcontextid' => $to->context()->id,
            'showinsubcontexts' => 0,
            'requiredbytheme' => 0,
            'pagetypepattern' => self::PAGETYPE,
            'subpagepattern' => $to->subpage(),
            'defaultregion' => $to->layout->first_region(),
            'defaultweight' => -10,
            'configdata' => base64_encode(serialize($config)),
            'timecreated' => $now,
            'timemodified' => $now,
        ]);
        \context_block::instance($id);
        return true;
    }

    /**
     * Add a block to a dashboard with its settings, as Moodle adds one: the block sets itself up once it is there.
     *
     * @param dashboard $to The dashboard.
     * @param string $name The name of the block, which must be installed.
     * @param string $region The region it goes in.
     * @param int $weight Its place in the region.
     * @param bool $visible Whether it is shown.
     * @param array|null $config Its settings, as data of JSON, or null for none.
     * @return int The id of the block.
     */
    public function add(dashboard $to, string $name, string $region, int $weight, bool $visible, ?array $config): int {
        global $CFG, $DB;
        require_once($CFG->libdir . '/blocklib.php');

        $now = time();
        $instance = (object) [
            'blockname' => $name,
            'parentcontextid' => $to->context()->id,
            'showinsubcontexts' => 0,
            'requiredbytheme' => 0,
            'pagetypepattern' => self::PAGETYPE,
            'subpagepattern' => $to->subpage(),
            'defaultregion' => $region,
            'defaultweight' => $weight,
            // The settings are turned back into the objects and lists the block kept.
            'configdata' => $config === null ? '' : base64_encode(serialize(json_decode(json_encode($config)))),
            'timecreated' => $now,
            'timemodified' => $now,
        ];
        $instance->id = $DB->insert_record('block_instances', $instance);
        \context_block::instance($instance->id);
        $block = block_instance($name, $instance);
        if ($block) {
            $block->instance_create();
        }
        if (!$visible) {
            $DB->insert_record('block_positions', (object) [
                'blockinstanceid' => $instance->id,
                'contextid' => $to->context()->id,
                'pagetype' => self::PAGETYPE,
                'subpage' => $to->subpage(),
                'visible' => 0,
                'region' => $region,
                'weight' => $weight,
            ]);
        }
        return (int) $instance->id;
    }

    /**
     * Whether a block can be put on a dashboard of this site: it is installed, turned on and made for dashboards.
     *
     * @param string $name The name of the block.
     * @return bool
     */
    public function available(string $name): bool {
        global $CFG, $DB;
        require_once($CFG->libdir . '/blocklib.php');

        return $DB->record_exists('block', ['name' => $name, 'visible' => 1])
            && blocks_name_allowed_in_format($name, self::PAGETYPE);
    }

    /**
     * Whether the person who is logged in may put a block on the dashboards of a context, as Moodle decides when it offers
     * the block in "Add a block": the block lets itself be added, is not one of the blocks every page keeps, and the person
     * holds the capability of the block for dashboards and may manage the blocks of a dashboard.
     *
     * @param \context $context The context of the dashboards: the system, or the person for their own.
     * @param string $name The name of the block, which must be available.
     * @return bool
     */
    public function can_add(\context $context, string $name): bool {
        global $CFG;
        require_once($CFG->libdir . '/blocklib.php');
        require_once($CFG->dirroot . '/my/lib.php');

        $block = block_instance($name);
        if (!$block || in_array($name, \block_manager::get_undeletable_block_types(), true)) {
            return false;
        }
        $page = new \moodle_page();
        $page->set_context($context);
        $page->set_pagetype(self::PAGETYPE);
        return $block->can_block_be_added($page) && $block->user_can_addto($page);
    }

    /**
     * Whether a page can have more than one block of a kind.
     *
     * @param string $name The name of the block.
     * @return bool
     */
    public function allows_multiple(string $name): bool {
        global $CFG;
        require_once($CFG->libdir . '/blocklib.php');

        $block = block_instance($name);
        return $block && $block->instance_allow_multiple();
    }

    /**
     * Move the blocks of some regions of a dashboard to other regions, where they were put and where they were moved to.
     *
     * @param dashboard $dashboard The dashboard.
     * @param string[] $moves The new region by old region.
     */
    public function relocate(dashboard $dashboard, array $moves): void {
        global $DB;

        $where = $this->where();
        $params = $this->params($dashboard->context(), $dashboard->subpage());
        foreach ($moves as $from => $to) {
            $DB->set_field_select('block_instances', 'defaultregion', $to, $where . ' AND defaultregion = :region', $params +
                ['region' => $from]);
            $DB->set_field('block_positions', 'region', $to, ['contextid' => $dashboard->context()->id,
                'pagetype' => self::PAGETYPE, 'subpage' => $dashboard->subpage(), 'region' => $from]);
        }
    }

    /**
     * Remove every block of a dashboard.
     *
     * @param dashboard $dashboard The dashboard.
     */
    public function delete_all(dashboard $dashboard): void {
        global $CFG, $DB;
        require_once($CFG->libdir . '/blocklib.php');

        $ids = $DB->get_fieldset_select('block_instances', 'id', $this->where(), $this->params(
            $dashboard->context(),
            $dashboard->subpage()
        ));
        if ($ids) {
            blocks_delete_instances($ids);
        }
    }

    /**
     * How many blocks a dashboard has.
     *
     * @param dashboard $dashboard The dashboard.
     * @return int
     */
    public function count(dashboard $dashboard): int {
        global $DB;

        return $DB->count_records_select('block_instances', $this->where(), $this->params(
            $dashboard->context(),
            $dashboard->subpage()
        ));
    }

    /**
     * How many blocks each of some dashboards has, counted by the database in one query.
     *
     * @param dashboard[] $dashboards The dashboards.
     * @return int[] By subpage of the dashboard; a dashboard without blocks is not in the list.
     */
    public function counts(array $dashboards): array {
        global $DB;

        $wanted = [];
        foreach ($dashboards as $dashboard) {
            $wanted[$dashboard->context()->id . '/' . $dashboard->subpage()] = $dashboard->subpage();
        }
        if (!$wanted) {
            return [];
        }
        // The blocks are counted by the database, which finds them by their context and their page with the index of the table.
        [$contexts, $params] = $DB->get_in_or_equal(array_values(array_unique(array_map(
            static fn(dashboard $dashboard): int => $dashboard->context()->id,
            $dashboards
        ))), SQL_PARAMS_NAMED, 'ctx');
        [$subpages, $subparams] = $DB->get_in_or_equal(array_values(array_unique($wanted)), SQL_PARAMS_NAMED, 'sub');
        $sql = "SELECT parentcontextid, subpagepattern, COUNT(1) AS blocks
                  FROM {block_instances}
                 WHERE parentcontextid $contexts
                   AND pagetypepattern = :pagetype
                   AND subpagepattern $subpages
              GROUP BY parentcontextid, subpagepattern";
        $counts = [];
        $groups = $DB->get_recordset_sql($sql, $params + $subparams + ['pagetype' => self::PAGETYPE]);
        foreach ($groups as $group) {
            $subpage = $wanted[$group->parentcontextid . '/' . $group->subpagepattern] ?? null;
            if ($subpage !== null) {
                $counts[$subpage] = ($counts[$subpage] ?? 0) + (int) $group->blocks;
            }
        }
        $groups->close();
        return $counts;
    }

    /**
     * Copy the blocks of a page to another one, as Moodle copies its default dashboard to each person: the block, what it
     * was set to, the permissions changed on it and the place it was moved to.
     *
     * @param \context $fromcontext Context of the page that has the blocks.
     * @param string $fromsubpage Its subpage.
     * @param \context $tocontext Context of the page that gets the copy.
     * @param string $tosubpage Its subpage.
     * @param string[] $regions The region of the copy for each region that changes its name.
     * @return int How many blocks were copied.
     */
    private function copy_page(
        \context $fromcontext,
        string $fromsubpage,
        \context $tocontext,
        string $tosubpage,
        array $regions = []
    ): int {
        global $CFG, $DB;
        require_once($CFG->libdir . '/blocklib.php');

        $instances = $DB->get_records_select(
            'block_instances',
            $this->where(),
            $this->params($fromcontext, $fromsubpage),
            'defaultweight ASC, id ASC'
        );
        $copies = [];
        foreach ($instances as $instance) {
            $originalid = (int) $instance->id;
            $originalcontext = \context_block::instance($originalid);
            unset($instance->id);
            $instance->parentcontextid = $tocontext->id;
            $instance->subpagepattern = $tosubpage;
            $instance->defaultregion = $regions[$instance->defaultregion] ?? $instance->defaultregion;
            $instance->timecreated = time();
            $instance->timemodified = $instance->timecreated;
            $instance->id = $DB->insert_record('block_instances', $instance);
            $copies[$originalid] = (int) $instance->id;
            $blockcontext = \context_block::instance($instance->id);
            $block = block_instance($instance->blockname, $instance);
            if (empty($block) || !$block->instance_copy($originalid)) {
                debugging("Could not copy the data of block instance {$originalid} ({$instance->blockname}).", DEBUG_DEVELOPER);
            }
            // The permissions changed on the block, of every role, in one read.
            foreach ($DB->get_records('role_capabilities', ['contextid' => $originalcontext->id]) as $override) {
                role_change_permission($override->roleid, $blockcontext, $override->capability, $override->permission);
            }
        }

        $positions = $DB->get_records('block_positions', ['contextid' => $fromcontext->id, 'pagetype' => self::PAGETYPE,
            'subpage' => $fromsubpage]);
        foreach ($positions as $position) {
            if (!isset($copies[$position->blockinstanceid])) {
                continue;
            }
            unset($position->id);
            $position->blockinstanceid = $copies[$position->blockinstanceid];
            $position->contextid = $tocontext->id;
            $position->subpage = $tosubpage;
            $position->region = $regions[$position->region] ?? $position->region;
            $DB->insert_record('block_positions', $position);
        }
        return count($copies);
    }

    /**
     * The condition that picks the blocks of one page.
     *
     * @return string
     */
    private function where(): string {
        return 'parentcontextid = :contextid AND pagetypepattern = :pagetype AND subpagepattern = :subpage';
    }

    /**
     * The values of the condition that picks the blocks of one page.
     *
     * @param \context $context Context of the page.
     * @param string $subpage Its subpage.
     * @return array
     */
    private function params(\context $context, string $subpage): array {
        return ['contextid' => $context->id, 'pagetype' => self::PAGETYPE, 'subpage' => $subpage];
    }
}
