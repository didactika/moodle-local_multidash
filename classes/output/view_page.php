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

namespace local_multidash\output;

use local_multidash\access;
use local_multidash\audience\resolver;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\layout;

/**
 * A dashboard on the screen: its header, with the menu to change to another one, and its rows of columns, each column a
 * block region that Moodle fills.
 *
 * It is exported after the header of the page is out, which is when Moodle has loaded the blocks.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class view_page implements \renderable, \templatable {
    /**
     * Describe the page.
     *
     * @param dashboard $dashboard The dashboard to show.
     * @param resolver $resolver Which dashboards the person can use.
     */
    public function __construct(
        /** @var dashboard The dashboard to show. */
        private readonly dashboard $dashboard,
        /** @var resolver Which dashboards the person can use. */
        private readonly resolver $resolver,
    ) {
    }

    /**
     * What the template shows.
     *
     * @param \renderer_base $output Renderer.
     * @return array
     */
    public function export_for_template(\renderer_base $output): array {
        global $PAGE, $USER;

        $dashboard = $this->dashboard;
        $editing = $PAGE->user_is_editing();
        $canedit = access::can_edit($dashboard);
        $rows = $this->rows($output, $editing);

        return [
            'layout' => $dashboard->layout,
            'header' => $dashboard->header,
            'banner' => $dashboard->header === 'banner',
            'plain' => $dashboard->header === 'plain',
            'surface' => $dashboard->surface,
            'density' => $dashboard->density,
            'accent' => $dashboard->accent,
            'name' => $dashboard->display_name(),
            'description' => $dashboard->display_description(),
            'greeting' => get_string('greeting', 'local_multidash', fullname($USER)),
            'editing' => $editing,
            'rows' => $rows,
            'empty' => !$rows,
            'canedit' => $canedit,
            'editblocksurl' => $canedit ? (new \moodle_url('/local/multidash/view.php', ['id' => $dashboard->id, 'edit' => 1,
                'sesskey' => sesskey()]))->out(false) : '',
            'settingsurl' => $canedit ? (new \moodle_url('/local/multidash/edit.php', ['id' => $dashboard->id]))->out(false) : '',
            'copyurl' => $dashboard->is_site() && access::can_create_own() ? (new \moodle_url(
                '/local/multidash/copy.php',
                ['id' => $dashboard->id, 'sesskey' => sesskey()]
            ))->out(false) : '',
        ] + $this->menu();
    }

    /**
     * The rows of the arrangement, each with its columns and the blocks Moodle drew for them.
     *
     * While nobody is editing, a column without blocks is left out and its row is shared by the others, so an arrangement
     * never shows a hole; while editing every column is there to receive blocks.
     *
     * @param \renderer_base $output Renderer.
     * @param bool $editing Whether the person is editing the blocks.
     * @return array[]
     */
    private function rows(\renderer_base $output, bool $editing): array {
        global $PAGE;

        $rows = [];
        foreach (layout::rows($this->dashboard->layout) as $columns) {
            $row = [];
            foreach ($columns as $region => $weight) {
                if (!$editing && !$PAGE->blocks->region_has_content($region, $output)) {
                    continue;
                }
                $row[] = [
                    'region' => $region,
                    'weight' => $weight,
                    'label' => layout::region_label($region),
                    'addblock' => $output->addblockbutton($region),
                    'blocks' => $output->custom_block_region($region),
                ];
            }
            if ($row) {
                $rows[] = ['columns' => $row];
            }
        }
        return $rows;
    }

    /**
     * The menu of the header: the dashboards the person can change to and the places where dashboards are kept.
     *
     * @return array
     */
    private function menu(): array {
        global $USER;

        $choices = [];
        $available = access::can_switch() ? $this->resolver->available((int) $USER->id) : [];
        if (count($available) > 1) {
            foreach ($available as $choice) {
                $choices[] = [
                    'name' => $choice->display_name(),
                    'current' => $choice->id === $this->dashboard->id,
                    'own' => !$choice->is_site(),
                    'url' => (new \moodle_url('/local/multidash/view.php', ['id' => $choice->id, 'choose' => 1,
                        'sesskey' => sesskey()]))->out(false),
                ];
            }
        }
        $links = [];
        if (access::can_create_own()) {
            $links[] = ['label' => get_string('mine_title', 'local_multidash'),
                'url' => (new \moodle_url('/local/multidash/mine.php'))->out(false)];
        }
        if (access::can_manage()) {
            $links[] = ['label' => get_string('manage_title', 'local_multidash'),
                'url' => (new \moodle_url('/local/multidash/manage.php'))->out(false)];
        }
        return [
            'choices' => $choices,
            'haschoices' => (bool) $choices,
            'links' => $links,
            'haslinks' => (bool) $links,
            'hasmenu' => $choices || $links,
            'divider' => $choices && $links,
        ];
    }
}
