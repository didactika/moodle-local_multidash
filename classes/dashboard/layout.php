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
 * How a dashboard is laid out: its sections from top to bottom, each one split into its own columns, whether the page has the
 * block drawer of the theme, and how wide the page is.
 *
 * Each column is a block region named after its section, so the blocks stay where they are when sections move or columns
 * change width. When a column or a section is removed, {@see self::relocations()} says where its blocks go.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class layout {
    /** @var int The most sections a dashboard can have. */
    public const MAX_SECTIONS = 12;

    /** @var string[] How wide the page can be besides a share of it; the first one is the one of a new dashboard. */
    public const WIDTHS = ['full', 'limited'];

    /** @var int The narrowest share of the page a dashboard can take, in percent. */
    public const MIN_PERCENT = 40;

    /** @var int The widest share of the page a dashboard can take, in percent, short of the whole page. */
    public const MAX_PERCENT = 95;

    /** @var string[] The splits offered for a section, as widths on the grid of 12; any other split is made by dragging. */
    public const PRESETS = ['12', '6-6', '8-4', '4-8', '4-4-4', '3-6-3', '3-3-3-3'];

    /** @var string The region of the block drawer of the theme, which the standard dashboard of Moodle has too. */
    public const DRAWER = 'side-pre';

    /**
     * Describe a layout.
     *
     * @param section[] $sections Its sections, from top to bottom; at least one.
     * @param bool $drawer Whether the page has the block drawer of the theme.
     * @param string $width How wide the page is: one of WIDTHS, or the share of the page it takes, in percent.
     */
    public function __construct(
        /** @var section[] Its sections, from top to bottom. */
        public readonly array $sections,
        /** @var bool Whether the page has the block drawer of the theme. */
        public readonly bool $drawer = true,
        /** @var string How wide the page is: full, limited or the share of the page it takes, in percent. */
        public readonly string $width = 'full',
    ) {
        if (!$sections) {
            throw new \coding_exception('A layout has at least one section.');
        }
    }

    /**
     * The layout of a new dashboard: one section of one column and the drawer.
     *
     * @return self
     */
    public static function default(): self {
        return new self([new section('main', [section::GRID])]);
    }

    /**
     * The layout some data describes: a record of the database or what a web service was sent. What is missing or cannot be
     * used takes the value of a new dashboard; sections without an id, or with one already taken, get a new one.
     *
     * @param \stdClass|array $data The fields sections (JSON or a list), drawer and width.
     * @return self
     */
    public static function from_data(\stdClass|array $data): self {
        $data = (array) $data;
        $sections = self::parse_sections($data['sections'] ?? null);
        $width = self::clean_width((string) ($data['width'] ?? ''));
        $drawer = array_key_exists('drawer', $data) ? !empty($data['drawer']) : true;
        return new self($sections ?: self::default()->sections, $drawer, $width);
    }

    /**
     * The sections a list describes, at most MAX_SECTIONS of them, each with an id of its own.
     *
     * @param mixed $value A JSON text or a list of sections, each an array or an object with id, widths and keepgaps.
     * @return section[]
     */
    private static function parse_sections(mixed $value): array {
        if (is_string($value)) {
            $value = json_decode($value, true);
        }
        if (!is_array($value)) {
            return [];
        }
        $sections = [];
        $taken = [];
        foreach (array_slice(array_values($value), 0, self::MAX_SECTIONS) as $item) {
            $item = (array) $item;
            $id = is_string($item['id'] ?? null) ? $item['id'] : '';
            if (!section::valid_id($id) || in_array($id, $taken, true)) {
                $item['id'] = section::new_id($taken);
            }
            $section = section::from_data($item);
            $taken[] = $section->id;
            $sections[] = $section;
        }
        return $sections;
    }

    /**
     * The fields the database keeps.
     *
     * @return array
     */
    public function to_record(): array {
        return [
            'sections' => json_encode(array_map(static fn(section $section): array => $section->to_array(), $this->sections)),
            'drawer' => (int) $this->drawer,
            'width' => $this->width,
        ];
    }

    /**
     * The same layout with other sections.
     *
     * @param array $sections The sections, as from_data reads them.
     * @return self
     */
    public function with_sections(array $sections): self {
        return self::from_data(['sections' => $sections, 'drawer' => $this->drawer, 'width' => $this->width]);
    }

    /**
     * The same layout with another drawer or width.
     *
     * @param bool $drawer Whether the page has the block drawer.
     * @param string $width How wide the page is.
     * @return self
     */
    public function with_page(bool $drawer, string $width): self {
        return new self($this->sections, $drawer, self::clean_width($width));
    }

    /**
     * A width that exists: one of WIDTHS or a share of the page between MIN_PERCENT and MAX_PERCENT, in steps of 5; otherwise
     * the width of a new dashboard.
     *
     * @param string $width The width asked for.
     * @return string
     */
    public static function clean_width(string $width): string {
        if (in_array($width, self::WIDTHS, true)) {
            return $width;
        }
        if (preg_match('/^\d{2,3}$/', $width)) {
            $percent = (int) $width;
            return (string) min(self::MAX_PERCENT, max(self::MIN_PERCENT, (int) (round($percent / 5) * 5)));
        }
        return self::WIDTHS[0];
    }

    /**
     * The share of the page the dashboard takes, when it was chosen by hand.
     *
     * @return int|null In percent, or null for a width that is not a share.
     */
    public function percent(): ?int {
        return in_array($this->width, self::WIDTHS, true) ? null : (int) $this->width;
    }

    /**
     * Every block region of the sections, from the top left to the bottom right. The drawer is a region of the theme and is
     * not one of them.
     *
     * @return string[]
     */
    public function regions(): array {
        return array_merge(...array_map(static fn(section $section): array => $section->regions(), $this->sections));
    }

    /**
     * The first column of the first section, where new blocks go and where blocks of a region the page does not have are shown.
     *
     * @return string
     */
    public function first_region(): string {
        return $this->sections[0]->region(0);
    }

    /**
     * Where the blocks of each region of this layout go in another one, for the regions the other one does not have. The
     * blocks of a column that is gone go to the last column of their section; the blocks of a section that is gone go to the
     * first column of the section that was above it, or of the first section when it was the first one.
     *
     * @param layout $to The other layout.
     * @return string[] The new region by old region.
     */
    public function relocations(layout $to): array {
        $kept = [];
        foreach ($to->sections as $section) {
            $kept[$section->id] = $section;
        }
        $moves = [];
        $above = null;
        foreach ($this->sections as $section) {
            $target = $kept[$section->id] ?? null;
            foreach ($section->regions() as $index => $region) {
                if ($target !== null) {
                    if ($index >= count($target->widths)) {
                        $moves[$region] = $target->region(count($target->widths) - 1);
                    }
                } else {
                    $moves[$region] = $above !== null ? $above->region(0) : $to->first_region();
                }
            }
            if ($target !== null) {
                $above = $target;
            }
        }
        return $moves;
    }

    /**
     * What people call the layout, in a few words, such as "3 sections · block drawer".
     *
     * @return string
     */
    public function label(): string {
        $count = count($this->sections);
        $parts = [get_string($count === 1 ? 'layout_sections_one' : 'layout_sections_many', 'local_multidash', $count)];
        if ($this->drawer) {
            $parts[] = get_string('layout_drawer', 'local_multidash');
        }
        return implode(' · ', $parts);
    }

    /**
     * The splits offered for a section, as lists of widths.
     *
     * @return int[][]
     */
    public static function presets(): array {
        return array_map(static fn(string $preset): array => array_map('intval', explode('-', $preset)), self::PRESETS);
    }
}
