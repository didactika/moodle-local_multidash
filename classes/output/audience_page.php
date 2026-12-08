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

use local_multidash\audience\audience;
use local_multidash\audience\type\registry;
use local_multidash\dashboard\dashboard;

/**
 * Who can see a dashboard of the site, as the page that changes it shows it: one row for each rule, with the kind of
 * audience, the name of its target and a button that removes it.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class audience_page implements \renderable, \templatable {
    /** @var string[] The colour of the badge of each kind of audience of the plugin; other kinds take secondary. */
    private const COLOURS = ['all' => 'primary', 'role' => 'info', 'cohort' => 'success', 'user' => 'warning'];

    /**
     * Describe the page.
     *
     * @param dashboard $dashboard The dashboard.
     * @param audience $audience Who can see it.
     */
    public function __construct(
        /** @var dashboard The dashboard. */
        private readonly dashboard $dashboard,
        /** @var audience Who can see it. */
        private readonly audience $audience,
    ) {
    }

    /**
     * What the template shows.
     *
     * @param \renderer_base $output Renderer.
     * @return array
     */
    public function export_for_template(\renderer_base $output): array {
        $rows = [];
        foreach ($this->audience->rules as $name => $ids) {
            $type = registry::get($name);
            $names = $type ? $type->target_names($ids) : [];
            foreach ($ids as $id) {
                $rows[] = [
                    'type' => $name,
                    'typelabel' => $type ? $type->label() : get_string('audience_type_missing', 'local_multidash'),
                    'colour' => self::COLOURS[$name] ?? 'secondary',
                    'label' => $names[$id] ?? get_string('audience_target_missing', 'local_multidash', $id),
                    'targetid' => $id,
                    'removeurl' => (new \moodle_url('/local/multidash/audience.php', ['id' => $this->dashboard->id,
                        'remove' => $name, 'targetid' => $id]))->out(false),
                ];
            }
        }
        return [
            'name' => $this->dashboard->display_name(),
            'enabled' => $this->dashboard->enabled,
            'sesskey' => sesskey(),
            'rows' => $rows,
            'empty' => !$rows,
            'viewurl' => (new \moodle_url('/local/multidash/view.php', ['id' => $this->dashboard->id]))->out(false),
            'editurl' => (new \moodle_url('/local/multidash/view.php', ['id' => $this->dashboard->id, 'edit' => 1,
                'sesskey' => sesskey()]))->out(false),
            'listurl' => (new \moodle_url('/local/multidash/manage.php'))->out(false),
        ];
    }
}
