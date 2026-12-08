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

namespace local_multidash\exchange;

use local_multidash\audience\assignment_store;
use local_multidash\audience\type\registry;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\style;

/**
 * Writes dashboards to a file another site can import: what each one is, its layout, its looks, its blocks with their
 * settings and who can see it, each target described by what identifies it on any site.
 *
 * The files of the blocks (pictures of a text, for instance) are not written; the import warns about the blocks that had
 * them.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class exporter {
    /** @var string What every file of dashboards says it is. */
    public const FORMAT = 'local_multidash';

    /** @var int The version of the file this plugin writes, and the newest it reads. */
    public const VERSION = 1;

    /**
     * The file of some dashboards.
     *
     * @param dashboard[] $dashboards The dashboards, none of them the one of Moodle.
     * @return array The file, ready to be written as JSON.
     */
    public function export(array $dashboards): array {
        $assignments = new assignment_store();
        $exported = [];
        foreach ($dashboards as $dashboard) {
            if ($dashboard->is_standard()) {
                continue;
            }
            $record = [
                'name' => $dashboard->name,
                'description' => $dashboard->description,
                'descriptionformat' => $dashboard->descriptionformat,
                'enabled' => $dashboard->enabled,
                'showtitle' => $dashboard->showtitle,
                'showdescription' => $dashboard->showdescription,
                'layout' => [
                    'sections' => array_map(static fn($section): array => $section->to_array(), $dashboard->layout->sections),
                    'drawer' => $dashboard->layout->drawer,
                    'width' => $dashboard->layout->width,
                ],
                'audience' => $dashboard->is_site() ? $this->audience($assignments->get($dashboard->id)->rules) : [],
                'blocks' => $this->blocks($dashboard),
            ];
            foreach (array_keys(style::PROPERTIES) as $property) {
                $record[$property] = $dashboard->$property;
            }
            $exported[] = $record;
        }
        return [
            'format' => self::FORMAT,
            'version' => self::VERSION,
            'exported' => time(),
            'dashboards' => $exported,
        ];
    }

    /**
     * The name of the file of some dashboards: the name of the only one, or a name for several, with the date.
     *
     * @param dashboard[] $dashboards The dashboards.
     * @return string
     */
    public function filename(array $dashboards): string {
        $name = count($dashboards) === 1 ? reset($dashboards)->name : get_string('export_filename', 'local_multidash');
        $slug = trim(preg_replace('/[^a-z0-9]+/', '-', \core_text::strtolower(clean_filename($name))), '-');
        return ($slug !== '' ? $slug : 'dashboards') . '-' . date('Ymd') . '.json';
    }

    /**
     * Who can see a dashboard, each target described for any site; the rules of a type that cannot be exported are left out.
     *
     * @param array $rules Ids of the targets by type.
     * @return array[] Each with type, key and label.
     */
    private function audience(array $rules): array {
        $exported = [];
        foreach ($rules as $name => $ids) {
            $type = registry::get($name);
            if ($type === null) {
                continue;
            }
            foreach ($ids as $id) {
                $target = $type->export_target((int) $id);
                if ($target !== null) {
                    $exported[] = ['type' => $name] + $target;
                }
            }
        }
        return $exported;
    }

    /**
     * The blocks of a dashboard: their type, where they are, whether they are shown and their settings.
     *
     * @param dashboard $dashboard The dashboard.
     * @return array[]
     */
    private function blocks(dashboard $dashboard): array {
        global $DB;

        $context = $dashboard->context();
        $instances = $DB->get_records('block_instances', [
            'parentcontextid' => $context->id,
            'pagetypepattern' => block_pages::PAGETYPE,
            'subpagepattern' => $dashboard->subpage(),
        ], 'defaultweight ASC, id ASC');
        $positions = [];
        foreach (
            $DB->get_records('block_positions', ['contextid' => $context->id, 'pagetype' => block_pages::PAGETYPE,
                'subpage' => $dashboard->subpage()]) as $position
        ) {
            $positions[(int) $position->blockinstanceid] = $position;
        }
        $blocks = [];
        foreach ($instances as $instance) {
            $position = $positions[(int) $instance->id] ?? null;
            $blockcontext = \context_block::instance($instance->id, IGNORE_MISSING);
            $blocks[] = [
                'name' => $instance->blockname,
                'region' => $position->region ?? $instance->defaultregion,
                'weight' => (int) ($position->weight ?? $instance->defaultweight),
                'visible' => $position === null || (bool) $position->visible,
                'config' => self::config((string) $instance->configdata),
                'files' => $blockcontext && $DB->record_exists_select(
                    'files',
                    'contextid = :contextid AND filename <> :dot',
                    ['contextid' => $blockcontext->id, 'dot' => '.']
                ),
            ];
        }
        return $blocks;
    }

    /**
     * The settings of a block as data of JSON: objects and lists of plain values.
     *
     * @param string $configdata The settings as Moodle keeps them.
     * @return array|null Null when the block has none.
     */
    private static function config(string $configdata): ?array {
        if ($configdata === '') {
            return null;
        }
        $config = unserialize(base64_decode($configdata), ['allowed_classes' => ['stdClass']]);
        if (!is_object($config) && !is_array($config)) {
            return null;
        }
        $data = json_decode(json_encode($config), true);
        return is_array($data) ? $data : null;
    }
}
