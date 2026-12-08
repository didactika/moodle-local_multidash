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

    /** @var string[] The regions of the drawers of the dashboard of Moodle, which themes name side-pre or side-post. */
    private const STANDARD_SIDES = ['side-pre', 'side-post'];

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
        // The content goes to the first column and the drawer to the second, or to the first when the arrangement has one.
        $side = in_array(layout::SECOND, layout::regions($to->layout), true) ? layout::SECOND : layout::MAIN;
        $regions = ['content' => layout::MAIN] + array_fill_keys(self::STANDARD_SIDES, $side);
        return $this->copy_page(\context_system::instance(), (string) $page->id, $to->context(), $to->subpage(), $regions);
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
     * How many blocks each dashboard has, in one read.
     *
     * @return int[] By subpage of the dashboard; a dashboard without blocks is not in the list.
     */
    public function counts(): array {
        global $DB;

        $sql = "SELECT subpagepattern, COUNT(1) AS blocks
                  FROM {block_instances}
                 WHERE pagetypepattern = :pagetype AND " . $DB->sql_like('subpagepattern', ':subpage') . "
              GROUP BY subpagepattern";
        $counts = $DB->get_records_sql_menu($sql, ['pagetype' => self::PAGETYPE,
            'subpage' => $DB->sql_like_escape(dashboard::SUBPAGE_PREFIX) . '%']);
        return array_map('intval', $counts);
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
        $roles = get_all_roles();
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
            foreach ($roles as $role) {
                foreach (get_capabilities_from_role_on_context($role, $originalcontext) as $override) {
                    role_change_permission($override->roleid, $blockcontext, $override->capability, $override->permission);
                }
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
