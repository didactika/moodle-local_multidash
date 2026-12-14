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
use local_multidash\audience\assignment_store;
use local_multidash\audience\resolver;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\section;
use local_multidash\dashboard\style;
use local_multidash\preferences;

/**
 * A dashboard on the screen.
 *
 * While nobody edits it, it is only the dashboard: a discreet menu to change to another dashboard and its sections, each a row
 * of the grid of Bootstrap split into columns that hold blocks. In edit mode, for whoever may change it, a row of icons on the
 * line of the title holds everything that changes it (the design, the details, who can see it and the way out),
 * every section gets the tools that split, move or remove it, and every column Moodle's "Add a block".
 *
 * In edit mode every section is drawn with all the columns it could have, the ones it does not use hidden, and hidden spare
 * sections follow, up to the most a dashboard can have: each of them is a block region of the page, so the tools change the
 * sections on the page as they are kept, without drawing the page again.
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
     * @param bool $usable Whether the person is given the dashboard, and not only previewing it.
     */
    public function __construct(
        /** @var dashboard The dashboard to show. */
        private readonly dashboard $dashboard,
        /** @var resolver Which dashboards the person can use. */
        private readonly resolver $resolver,
        /** @var bool Whether the person is given the dashboard. */
        private readonly bool $usable = true,
    ) {
    }

    /** @var string[]|null The sections the person folded, read once. */
    private ?array $folded = null;

    /** @var section[]|null The hidden sections edit mode keeps ready to be added, made once. */
    private ?array $spares = null;

    /**
     * The sections of the dashboard the person folded; none while the site does not let sections be folded.
     *
     * @return string[] Ids of the sections.
     */
    private function folded(): array {
        global $USER;

        $this->folded ??= preferences::collapsed($this->dashboard->id, (int) $USER->id);
        return $this->folded;
    }

    /**
     * Whether the dashboard is being edited by whoever may change it.
     *
     * @return bool
     */
    public function editing(): bool {
        global $PAGE;

        return $PAGE->user_is_editing() && access::can_edit($this->dashboard);
    }

    /**
     * Say who may change the blocks of the page: whoever may change the dashboard. Anyone else, such as whoever looks after
     * every dashboard and previews one of another person, finds its blocks locked, even with the editing of Moodle on: a
     * capability held for the whole site would otherwise let them change the blocks of someone else's own dashboard.
     *
     * @param \moodle_page $page The page the dashboard is drawn on.
     */
    public function set_up_blocks(\moodle_page $page): void {
        $page->set_blocks_editing_capability(access::editing_capability($this->dashboard));
        if (!access::can_edit($this->dashboard)) {
            $page->force_lock_all_blocks();
        }
    }

    /**
     * The block regions the page has: the columns of the sections and, in edit mode, every column the sections could have
     * and the ones of the spare sections.
     *
     * @return string[]
     */
    public function regions(): array {
        if (!$this->editing()) {
            return $this->dashboard->layout->regions();
        }
        $regions = [];
        foreach (array_merge($this->dashboard->layout->sections, $this->spares()) as $section) {
            for ($column = 0; $column < section::MAX_COLUMNS; $column++) {
                $regions[] = $section->region($column);
            }
        }
        return $regions;
    }

    /**
     * The hidden sections edit mode keeps ready to be added, with ids no section of the dashboard has.
     *
     * @return section[]
     */
    public function spares(): array {
        if ($this->spares === null) {
            $sections = $this->dashboard->layout->sections;
            $taken = array_map(static fn(section $section): string => $section->id, $sections);
            $this->spares = [];
            for ($count = count($sections); $count < layout::MAX_SECTIONS; $count++) {
                $id = section::new_id($taken);
                $taken[] = $id;
                $this->spares[] = new section($id, [section::GRID]);
            }
        }
        return $this->spares;
    }

    /**
     * What the template shows.
     *
     * @param \renderer_base $output Renderer.
     * @return array
     */
    public function export_for_template(\renderer_base $output): array {
        $dashboard = $this->dashboard;
        $editing = $this->editing();
        // In edit mode a hidden description is drawn hidden, so the Design panel can show it while it is being chosen.
        $description = ($dashboard->showdescription || $editing) && trim(strip_tags($dashboard->description)) !== ''
            ? $dashboard->display_description() : '';
        $sections = [];
        foreach ($dashboard->layout->sections as $index => $section) {
            $exported = $this->section($section, $index, $output, $editing);
            if ($exported !== null) {
                $sections[] = $exported;
            }
        }
        if ($editing) {
            $used = count($sections);
            foreach ($this->spares() as $index => $section) {
                $sections[] = ['spare' => true] + $this->section($section, $used + $index, $output, true);
            }
        }

        return [
            'id' => $dashboard->id,
            'surface' => $dashboard->surface,
            'density' => $dashboard->density,
            'accent' => style::variable($dashboard->accent) === null ? $dashboard->accent : 'variable',
            'width' => $dashboard->layout->percent() === null ? $dashboard->layout->width : 'custom',
            'style' => self::style($dashboard),
            'editing' => $editing,
            'description' => $description,
            'descriptionhidden' => !$dashboard->showdescription,
            'editbar' => $editing ? $this->editbar() : null,
            'sections' => $sections,
            'empty' => !$editing && !$sections,
            'canedit' => access::can_edit($dashboard),
            'editurl' => (new \moodle_url('/local/multidash/view.php', ['id' => $dashboard->id, 'edit' => 1,
                'sesskey' => sesskey()]))->out(false),
            'preview' => !$this->usable,
        ];
    }

    /**
     * The custom property of the root of the dashboard for a colour of the theme kept by its property. The name of the property
     * is checked when it is kept, so it is safe in the attribute. A width chosen by hand is a class of the page instead (see
     * {@see self::width_class()}), since the title of the page keeps to it too.
     *
     * @param dashboard $dashboard The dashboard.
     * @return string The declarations, or an empty text.
     */
    public static function style(dashboard $dashboard): string {
        $style = [];
        $variable = style::variable($dashboard->accent);
        if ($variable !== null) {
            $style[] = '--lmd-accent: var(' . $variable . ')';
        }
        return implode('; ', $style);
    }

    /**
     * The class of the page for a width chosen by hand: the page keeps to that share of the window, the title and the tools of
     * the header included, as it does with the narrower width of the theme.
     *
     * @param dashboard $dashboard The dashboard.
     * @return string|null The class, or null when the width is not chosen by hand.
     */
    public static function width_class(dashboard $dashboard): ?string {
        $percent = $dashboard->layout->percent();
        return $percent === null ? null : 'local-multidash-width-' . $percent;
    }

    /**
     * The discreet menu of the dashboard, drawn for the header of the page, on the line of the title. It is left out in edit
     * mode, where the bar holds what matters, and when it would have nothing in it. Its check "Remember my choice" saves
     * without leaving the page.
     *
     * @param \renderer_base $output Renderer.
     * @return string HTML, or an empty text.
     */
    public function menu_html(\renderer_base $output): string {
        $menu = $this->menu($this->editing());
        if (!$menu['hasmenu']) {
            return '';
        }
        $html = $output->render_from_template('local_multidash/view/switcher', $menu);
        if ($menu['remember'] !== null) {
            // The component local_multidash/Switcher turns the check where it is; it draws nothing, so its place is hidden.
            $html .= \html_writer::div('', 'd-none', [
                'data-react-component' => '@moodle/lms/local_multidash/Switcher',
                'data-react-props' => '{}',
            ]);
        }
        return $html;
    }

    /**
     * The icons of edit mode, drawn for the header of the page, on the line of the title: the design, the details, who can
     * see it and the way out. Each one says what it does in a tooltip of Moodle.
     *
     * @param \renderer_base $output Renderer.
     * @return string HTML, or an empty text out of edit mode.
     */
    public function actions_html(\renderer_base $output): string {
        return $this->editing() ? $output->render_from_template('local_multidash/view/edit_actions', $this->actions()) : '';
    }

    /**
     * One section: its columns, each with its width, Moodle's "Add a block" in edit mode and its blocks. Without edit mode a
     * section with no blocks at all is left out, and so is an empty column of a section with blocks: the others share its room,
     * so the section keeps the whole width, unless the section keeps its gaps. In edit mode the section has every column it
     * could have, the ones it does not use hidden.
     *
     * @param section $section The section.
     * @param int $index Its place, counted from 0.
     * @param \renderer_base $output Renderer.
     * @param bool $editing Whether the dashboard is being edited.
     * @return array|null Null when the section is left out.
     */
    private function section(section $section, int $index, \renderer_base $output, bool $editing): ?array {
        global $PAGE;

        $columns = [];
        $count = $editing ? section::MAX_COLUMNS : count($section->widths);
        $filled = [];
        for ($column = 0; $column < $count; $column++) {
            $filled[$column] = $editing || $PAGE->blocks->region_has_content($section->region($column), $output);
        }
        $widths = $editing ? $section->widths : $section->shown_widths($filled);
        if (!$editing && !$widths) {
            return null;
        }
        // In edit mode every column is drawn; out of it, the ones shown, with or without blocks.
        foreach (array_keys($editing ? $filled : $widths) as $column) {
            $region = $section->region($column);
            $columns[] = [
                'region' => $region,
                'width' => $widths[$column] ?? section::GRID / section::MAX_COLUMNS,
                'hidden' => !isset($section->widths[$column]),
                'label' => get_string('column_label', 'local_multidash', ['section' => $index + 1, 'column' => $column + 1]),
                'addblock' => $editing ? $output->addblockbutton($region) : '',
                'blocks' => $output->custom_block_region($region),
            ];
        }
        return [
            'spare' => false,
            'id' => $section->id,
            'number' => $index + 1,
            'label' => get_string('section_label', 'local_multidash', $index + 1),
            'foldable' => !$editing && preferences::collapsible(),
            'folded' => !$editing && in_array($section->id, $this->folded(), true),
            'columns' => $columns,
        ];
    }

    /**
     * What edit mode adds to the page: the tools that change the sections and, when nobody can see the dashboard yet, a
     * notice.
     *
     * @return array
     */
    private function editbar(): array {
        return [
            'tools' => edit_tools::render($this->dashboard, $this->spares()),
            'nobody' => $this->nobody(),
        ];
    }

    /**
     * Whether the dashboard is one of the site that nobody can see yet, while whoever edits it can choose who can.
     *
     * @return bool
     */
    private function nobody(): bool {
        $dashboard = $this->dashboard;
        return $dashboard->is_site() && access::can_assign() && (new assignment_store())->get($dashboard->id)->is_empty();
    }

    /**
     * The icons of edit mode.
     *
     * @return array
     */
    private function actions(): array {
        $id = $this->dashboard->id;
        $nobody = $this->nobody();

        return [
            'id' => $id,
            'canassign' => $this->dashboard->is_site() && !$this->dashboard->is_standard() && access::can_assign(),
            'nobody' => $nobody,
            'leaveurl' => (new \moodle_url('/local/multidash/view.php', ['id' => $id, 'edit' => 0, 'sesskey' => sesskey()]))
                ->out(false),
            'donelabel' => get_string($nobody ? 'action_done_audience' : 'action_done', 'local_multidash'),
        ];
    }

    /**
     * The discreet menu of the dashboard. In it are the dashboards the person can change to, those of the site apart from their
     * own, what can be done with this dashboard, the places where dashboards are managed and, at its foot, whether the choice is
     * kept for next time. It is left out in edit mode, where the bar holds what matters.
     *
     * @param bool $editing Whether the dashboard is being edited.
     * @return array
     */
    private function menu(bool $editing): array {
        global $USER;

        $site = [];
        $own = [];
        $available = access::can_switch() ? $this->resolver->available((int) $USER->id) : [];
        if (count($available) > 1) {
            foreach ($available as $choice) {
                $item = [
                    'name' => $choice->display_name(),
                    'current' => $choice->id === $this->dashboard->id,
                    'url' => (new \moodle_url('/local/multidash/view.php', ['id' => $choice->id, 'choose' => 1,
                        'sesskey' => sesskey()]))->out(false),
                ];
                if ($choice->is_site()) {
                    $site[] = $item;
                } else {
                    $own[] = $item;
                }
            }
        }
        $choices = array_merge($site, $own);
        // The two kinds of dashboards are told apart only when the person has both.
        $groups = $site && $own ? [
            ['label' => get_string('switcher_group_site', 'local_multidash'), 'choices' => $site],
            ['label' => get_string('switcher_group_own', 'local_multidash'), 'choices' => $own],
        ] : ($choices ? [['label' => get_string('switcher_choose', 'local_multidash'), 'choices' => $choices]] : []);

        $actions = [];
        if (access::can_edit($this->dashboard)) {
            $actions[] = ['label' => get_string('action_edit_dashboard', 'local_multidash'), 'icon' => 't/edit',
                'url' => (new \moodle_url('/local/multidash/view.php', ['id' => $this->dashboard->id, 'edit' => 1,
                    'sesskey' => sesskey()]))->out(false)];
        }
        if ($this->dashboard->is_site() && !$this->dashboard->is_standard() && $this->usable && access::can_manage_own()) {
            $actions[] = ['label' => get_string('action_copytomine', 'local_multidash'), 'icon' => 't/copy',
                'url' => (new \moodle_url('/local/multidash/copy.php', ['id' => $this->dashboard->id,
                    'sesskey' => sesskey()]))->out(false)];
        }
        $places = [];
        if (access::can_manage_own()) {
            $places[] = ['label' => get_string('mine_title', 'local_multidash'), 'icon' => 'i/user',
                'url' => (new \moodle_url('/local/multidash/mine.php'))->out(false)];
        }
        if (access::can_manage_site()) {
            $places[] = ['label' => get_string('manage_title', 'local_multidash'), 'icon' => 'i/settings',
                'url' => (new \moodle_url('/local/multidash/manage.php'))->out(false)];
        }
        if (access::can_view_others()) {
            $places[] = ['label' => get_string('report_title', 'local_multidash'), 'icon' => 'i/report',
                'url' => (new \moodle_url('/local/multidash/report.php'))->out(false)];
        }
        $remember = null;
        if ($choices && preferences::site_remembers()) {
            $remembers = preferences::remembers((int) $USER->id);
            $remember = [
                'on' => $remembers,
                'url' => (new \moodle_url('/local/multidash/view.php', ['id' => $this->dashboard->id,
                    'remember' => (int) !$remembers, 'sesskey' => sesskey()]))->out(false),
                'help' => get_string('switcher_remember_help', 'local_multidash'),
                'helplabel' => get_string('helpprefix2', 'moodle', get_string('switcher_remember', 'local_multidash')),
            ];
        }
        return [
            'haschoices' => (bool) $choices,
            'groups' => $groups,
            'actions' => $actions,
            'actionsdivider' => $choices && $actions,
            'places' => $places,
            'hasplaces' => (bool) $places,
            'placesdivider' => ($choices || $actions) && $places,
            'remember' => $remember,
            'hasmenu' => !$editing && ($choices || $actions || $places),
        ];
    }
}
