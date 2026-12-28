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

use local_multidash\access;
use local_multidash\audience\audience;
use local_multidash\audience\type\registry;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\layout;
use local_multidash\dashboard\manager;
use local_multidash\dashboard\store;
use local_multidash\dashboard\style;

/**
 * Imports the dashboards of a file another site exported, in steps, as Moodle restores a backup.
 *
 * First the file is read and checked, and a plan says what each dashboard brings (its sections and blocks), what cannot
 * come (a block this site does not have, the files of a block) and who could see it: each role, cohort or person of the
 * file is found on this site or, when it is not here, can be replaced with one that is, or left out. Then the dashboards
 * chosen are created with those choices, at the end of the list, and turned on only when asked. The same file always
 * gives the same plan, so the choices refer to its parts by their place in it.
 *
 * Who can see a dashboard is imported only into the dashboards of the site, by whoever may choose it.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class importer {
    /** @var int The most dashboards a file can bring. */
    public const MAX_DASHBOARDS = 50;

    /** @var int The most blocks a dashboard of a file can bring. */
    public const MAX_BLOCKS = 100;

    /** @var int The largest file read, in bytes. */
    public const MAX_BYTES = 4194304;

    /** @var string A block of the file that can be put on a dashboard. */
    private const BLOCK_OK = 'ok';

    /** @var string A block of the file this site does not have, or not for dashboards. */
    private const BLOCK_MISSING = 'missing';

    /** @var string A block of the file the person may not add to a dashboard. */
    private const BLOCK_DENIED = 'denied';

    /** @var string[] What can be done with each block of the file, one of the BLOCK constants by name, read once. */
    private array $blockstatus = [];

    /** @var array The dashboards of the file, checked. */
    private array $dashboards;

    /** @var array[] The targets of the audiences of the file, once each: type, key, label, and the id found here or null. */
    private array $targets = [];

    /** @var string Where the dashboards go: one of the scopes of {@see access}, the site or the person's own. */
    private readonly string $scope;

    /**
     * Read a file.
     *
     * @param string $content The text of the file.
     * @param string $scope Where the dashboards go: one of the scopes of {@see access}, the site or the person's own.
     * @throws \moodle_exception When it is not a file of dashboards this plugin can read.
     */
    public function __construct(string $content, string $scope) {
        $this->scope = $scope;
        if ($content === '' || strlen($content) > self::MAX_BYTES) {
            throw new \moodle_exception('import_invalid', 'local_multidash');
        }
        $file = json_decode($content, true);
        if (
            !is_array($file) || ($file['format'] ?? null) !== exporter::FORMAT || !is_int($file['version'] ?? null)
                || $file['version'] < 1 || !is_array($file['dashboards'] ?? null) || !array_is_list($file['dashboards'])
        ) {
            throw new \moodle_exception('import_invalid', 'local_multidash');
        }
        if ($file['version'] > exporter::VERSION) {
            throw new \moodle_exception('import_newer', 'local_multidash');
        }
        if (!$file['dashboards'] || count($file['dashboards']) > self::MAX_DASHBOARDS) {
            throw new \moodle_exception('import_count', 'local_multidash', '', self::MAX_DASHBOARDS);
        }
        $this->dashboards = array_map([$this, 'check_dashboard'], $file['dashboards']);
        if ($this->imports_audience()) {
            foreach ($this->dashboards as $dashboard) {
                foreach ($dashboard['audience'] as $rule) {
                    $this->target_ref($rule);
                }
            }
        }
    }

    /**
     * The importer of the file the person uploaded to one of their draft areas.
     *
     * @param int $draftid The draft area.
     * @param string $scope Where the dashboards go.
     * @return self
     * @throws \moodle_exception When the area has no file or it is not a file of dashboards.
     */
    public static function from_draft(int $draftid, string $scope): self {
        global $USER;

        $files = get_file_storage()->get_area_files(
            \context_user::instance($USER->id)->id,
            'user',
            'draft',
            $draftid,
            'id DESC',
            false
        );
        $file = reset($files);
        if (!$file || $file->get_filesize() > self::MAX_BYTES) {
            throw new \moodle_exception('import_invalid', 'local_multidash');
        }
        return new self($file->get_content(), $scope);
    }

    /**
     * What importing the file would do, for the person to review before it is done.
     *
     * @return array dashboards (each with index, name, description, sections, blocks, enabled, audience and warnings),
     * targets (each with ref, type, label, found and the choices to replace it; the label is the name the target has on this
     * site or, when it is not found, the one of the file) and notes about the whole file.
     */
    public function plan(): array {
        $names = array_map(
            static fn(dashboard $dashboard): string => \core_text::strtolower($dashboard->name),
            $this->scope === access::SCOPE_SITE ? (new store())->site_dashboards() : (new store())->owned_by($this->owner())
        );
        $dashboards = [];
        foreach ($this->dashboards as $index => $dashboard) {
            $warnings = [];
            if (in_array(\core_text::strtolower($dashboard['name']), $names, true)) {
                $warnings[] = get_string('import_warn_samename', 'local_multidash', $dashboard['name']);
            }
            [$blocks, $blockwarnings] = $this->blocks_to_add($dashboard);
            $warnings = array_merge($warnings, $blockwarnings);
            foreach ($dashboard['unknown'] as $type) {
                $warnings[] = get_string('import_warn_type', 'local_multidash', $type);
            }
            $refs = [];
            if ($this->imports_audience()) {
                foreach ($dashboard['audience'] as $rule) {
                    $refs[] = $this->target_ref($rule);
                }
            }
            $dashboards[] = [
                'index' => $index,
                'name' => $dashboard['name'],
                'description' => shorten_text(html_to_text($dashboard['description'], 0, false), 160),
                'sections' => count($dashboard['layout']->sections),
                'blocks' => count($blocks),
                'enabled' => $dashboard['enabled'],
                'audience' => array_values(array_unique($refs)),
                'warnings' => array_values(array_unique($warnings)),
            ];
        }

        $targets = [];
        foreach ($this->targets as $ref => $target) {
            $type = registry::get($target['type']);
            $choices = [];
            if ($target['id'] === null) {
                foreach ($type->replacement_choices() as $id => $label) {
                    $choices[] = ['id' => (int) $id, 'label' => $label];
                }
            }
            $here = $target['id'] === null ? null : ($type->target_names([$target['id']])[$target['id']] ?? null);
            $targets[] = [
                'ref' => $ref,
                'type' => $target['type'],
                'typelabel' => $type->label(),
                'label' => $here ?? $target['label'],
                'found' => $target['id'] !== null,
                'choices' => $choices,
            ];
        }

        $notes = [];
        $audiences = array_filter($this->dashboards, static fn(array $dashboard): bool => (bool) $dashboard['audience']);
        if ($this->scope !== access::SCOPE_SITE && $audiences) {
            $notes[] = get_string('import_note_own', 'local_multidash');
        } else if ($this->scope === access::SCOPE_SITE && !access::can_assign()) {
            $notes[] = get_string('import_note_noassign', 'local_multidash');
        }
        return ['dashboards' => $dashboards, 'targets' => $targets, 'notes' => $notes];
    }

    /**
     * Create the dashboards chosen.
     *
     * @param int[] $include The places in the file of the dashboards to create.
     * @param int[] $replacements The target that replaces each one this site does not have, by its ref; one left out has 0.
     * @param bool $enable Whether the dashboards of the site are turned on at once; when not, nobody sees them until they are.
     * @return dashboard[] The new dashboards.
     */
    public function import(array $include, array $replacements, bool $enable): array {
        global $DB;

        $manager = manager::instance();
        $blocks = new block_pages();
        $created = [];
        $transaction = $DB->start_delegated_transaction();
        foreach ($this->dashboards as $index => $source) {
            if (!in_array($index, $include, true)) {
                continue;
            }
            $data = (object) ([
                'name' => $source['name'],
                'description' => $source['description'],
                'descriptionformat' => $source['descriptionformat'],
                'showtitle' => $source['showtitle'],
                'showdescription' => $source['showdescription'],
                'enabled' => $this->scope === access::SCOPE_SITE ? $enable : true,
            ] + $source['layout']->to_record());
            foreach (array_keys(style::PROPERTIES) as $property) {
                $data->$property = $source[$property];
            }
            $dashboard = $manager->create($data, $this->scope === access::SCOPE_SITE ? null : $this->owner(), manager::START_EMPTY);
            [$added] = $this->blocks_to_add($source);
            foreach ($added as $block) {
                $blocks->add($dashboard, $block['name'], $block['region'], $block['weight'], $block['visible'], $block['config']);
            }
            if ($this->imports_audience()) {
                $rules = [];
                foreach ($source['audience'] as $rule) {
                    $ref = $this->target_ref($rule);
                    $id = $this->targets[$ref]['id'] ?? (isset($replacements[$ref]) && $replacements[$ref] > 0
                        ? $this->replacement($ref, (int) $replacements[$ref]) : null);
                    if ($id !== null) {
                        $rules[$rule['type']][] = $id;
                    }
                }
                if ($rules) {
                    $manager->assign($dashboard, new audience($rules));
                }
            }
            $created[] = $dashboard;
        }
        $transaction->allow_commit();
        return $created;
    }

    /**
     * Whether who can see the dashboards is imported: only into the dashboards of the site, by whoever may choose it.
     *
     * @return bool
     */
    private function imports_audience(): bool {
        return $this->scope === access::SCOPE_SITE && access::can_assign();
    }

    /**
     * The person whose own dashboards are imported.
     *
     * @return int
     */
    private function owner(): int {
        global $USER;

        return (int) $USER->id;
    }

    /**
     * The place of a target of the file in the list of targets, added the first time it is met.
     *
     * @param array $rule The rule: type, key and label.
     * @return int
     */
    private function target_ref(array $rule): int {
        foreach ($this->targets as $ref => $target) {
            if ($target['type'] === $rule['type'] && $target['key'] === $rule['key']) {
                return $ref;
            }
        }
        $this->targets[] = $rule + ['id' => registry::get($rule['type'])->find_target($rule['key'])];
        return array_key_last($this->targets);
    }

    /**
     * The target chosen to replace one this site does not have, when it is one of those offered.
     *
     * @param int $ref The target of the file.
     * @param int $id The id chosen.
     * @return int|null
     */
    private function replacement(int $ref, int $id): ?int {
        $choices = registry::get($this->targets[$ref]['type'])->replacement_choices();
        return isset($choices[$id]) ? $id : null;
    }

    /**
     * A dashboard of the file with every value checked: what is missing or cannot be used takes the value of a new dashboard,
     * and the rules of who can see it of a kind this site does not have are put apart.
     *
     * @param mixed $source The dashboard as the file has it.
     * @return array
     * @throws \moodle_exception When it is not a dashboard.
     */
    private function check_dashboard(mixed $source): array {
        if (!is_array($source) || !is_string($source['name'] ?? null) || trim($source['name']) === '') {
            throw new \moodle_exception('import_invalid', 'local_multidash');
        }
        $layout = is_array($source['layout'] ?? null) ? $source['layout'] : [];
        $checked = [
            'name' => \core_text::substr(clean_param(trim($source['name']), PARAM_TEXT), 0, 255),
            'description' => clean_text(is_string($source['description'] ?? null) ? $source['description'] : '', FORMAT_HTML),
            'descriptionformat' => self::text_format($source['descriptionformat'] ?? null),
            'enabled' => self::flag($source['enabled'] ?? null, true),
            'showtitle' => self::flag($source['showtitle'] ?? null, true),
            'showdescription' => self::flag($source['showdescription'] ?? null, true),
            'layout' => layout::from_data([
                'sections' => is_array($layout['sections'] ?? null) ? $layout['sections'] : null,
                'drawer' => self::flag($layout['drawer'] ?? null, true),
                'width' => is_string($layout['width'] ?? null) ? $layout['width'] : '',
            ]),
            'audience' => [],
            'unknown' => [],
            'blocks' => [],
        ];
        foreach (array_keys(style::PROPERTIES) as $property) {
            $checked[$property] = style::clean($property, is_string($source[$property] ?? null) ? $source[$property] : null);
        }
        foreach (is_array($source['audience'] ?? null) ? $source['audience'] : [] as $rule) {
            $type = is_array($rule) && is_string($rule['type'] ?? null) ? registry::get($rule['type']) : null;
            if ($type === null) {
                $checked['unknown'][] = is_array($rule) && is_string($rule['type'] ?? null)
                    ? clean_param($rule['type'], PARAM_TEXT) : '?';
                continue;
            }
            $checked['audience'][] = [
                'type' => $type->name(),
                'key' => is_string($rule['key'] ?? null) || is_int($rule['key'] ?? null) ? (string) $rule['key'] : '',
                'label' => clean_param(is_string($rule['label'] ?? null) ? $rule['label'] : '', PARAM_TEXT),
            ];
        }
        $checked['unknown'] = array_values(array_unique($checked['unknown']));
        $regions = array_merge($checked['layout']->regions(), [layout::DRAWER]);
        $sourceblocks = is_array($source['blocks'] ?? null) ? array_slice($source['blocks'], 0, self::MAX_BLOCKS) : [];
        foreach ($sourceblocks as $block) {
            if (!is_array($block) || !is_string($block['name'] ?? null) || !preg_match('/^[a-z][a-z0-9_]*$/', $block['name'])) {
                continue;
            }
            $region = is_string($block['region'] ?? null) && in_array($block['region'], $regions, true)
                ? $block['region'] : $checked['layout']->first_region();
            $checked['blocks'][] = [
                'name' => $block['name'],
                'region' => $region,
                'weight' => is_numeric($block['weight'] ?? null) ? (int) max(-1000, min(1000, $block['weight'])) : 0,
                'visible' => self::flag($block['visible'] ?? null, true),
                'config' => is_array($block['config'] ?? null) ? $block['config'] : null,
                'files' => self::flag($block['files'] ?? null, false),
            ];
        }
        return $checked;
    }

    /**
     * A yes or no of the file, written as a boolean, a number or a text.
     *
     * @param mixed $value The value as the file has it.
     * @param bool $default What it is when it is missing or of another type.
     * @return bool
     */
    private static function flag(mixed $value, bool $default): bool {
        return is_bool($value) || is_int($value) || is_string($value) ? (bool) $value : $default;
    }

    /**
     * The format of a description of the file, one of the FORMAT constants of Moodle written as a number or as a text.
     *
     * @param mixed $value The value as the file has it.
     * @return int The format, HTML when the value is not one of them.
     */
    private static function text_format(mixed $value): int {
        $format = is_int($value) || is_string($value) ? (string) $value : '';
        return (int) (in_array($format, [FORMAT_HTML, FORMAT_MOODLE, FORMAT_PLAIN, FORMAT_MARKDOWN], true) ? $format : FORMAT_HTML);
    }

    /**
     * The blocks of a dashboard of the file that are put on it, with the same checks as Moodle's "Add a block", and what is
     * said about the ones that are not: a block this site does not have, one the person may not add, a second block of a
     * kind a page has only one of, and the files a block had.
     *
     * @param array $dashboard A dashboard of the file, checked.
     * @return array The blocks to add and the warnings, as a list of two lists.
     */
    private function blocks_to_add(array $dashboard): array {
        $pages = new block_pages();
        $blocks = [];
        $warnings = [];
        $placed = [];
        foreach ($dashboard['blocks'] as $block) {
            $name = $block['name'];
            $status = $this->block_status($name);
            if ($status === self::BLOCK_MISSING) {
                $warnings[] = get_string('import_warn_block', 'local_multidash', $name);
            } else if ($status === self::BLOCK_DENIED) {
                $warnings[] = get_string('import_warn_blockdenied', 'local_multidash', self::block_label($name));
            } else if (isset($placed[$name]) && !$pages->allows_multiple($name)) {
                $warnings[] = get_string('import_warn_blockonce', 'local_multidash', self::block_label($name));
            } else {
                $placed[$name] = true;
                $blocks[] = $block;
                if ($block['files']) {
                    $warnings[] = get_string('import_warn_files', 'local_multidash', self::block_label($name));
                }
            }
        }
        return [$blocks, array_values(array_unique($warnings))];
    }

    /**
     * What can be done with a block of the file on the dashboards it goes to.
     *
     * @param string $name The name of the block.
     * @return string One of the BLOCK constants.
     */
    private function block_status(string $name): string {
        if (!isset($this->blockstatus[$name])) {
            $pages = new block_pages();
            $context = $this->scope === access::SCOPE_SITE ? \context_system::instance() : \context_user::instance($this->owner());
            $this->blockstatus[$name] = match (true) {
                !$pages->available($name) => self::BLOCK_MISSING,
                !$pages->can_add($context, $name) => self::BLOCK_DENIED,
                default => self::BLOCK_OK,
            };
        }
        return $this->blockstatus[$name];
    }

    /**
     * What a block is called on this site.
     *
     * @param string $name The name of the block.
     * @return string
     */
    private static function block_label(string $name): string {
        return get_string_manager()->string_exists('pluginname', 'block_' . $name)
            ? get_string('pluginname', 'block_' . $name) : $name;
    }
}
