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
 * One section of a dashboard: a row across the page split into columns, each one a block region.
 *
 * The widths of the columns are parts of a grid of 12, as the grid of Bootstrap counts them. The id of the section names its
 * regions, so the blocks of a column stay in it when the section moves or its columns change width.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class section {
    /** @var int The parts of the grid a section is split into. */
    public const GRID = 12;

    /** @var int The most columns a section can have. */
    public const MAX_COLUMNS = 4;

    /** @var int The least width of a column, in parts of the grid. */
    public const MIN_WIDTH = 2;

    /** @var string What the region names of the dashboards start with, which no theme uses. */
    public const REGION_PREFIX = 'md-';

    /**
     * @var string What an id can be: a few lowercase letters, so a region name fits the 16 characters of Moodle. Moodle reads
     * the region a block is dragged to as letters, hyphens and underscores only, so no region name has a digit.
     */
    private const ID_PATTERN = '/^[a-z]{1,6}$/';

    /** @var string The letters that name the columns of a section, from left to right. */
    private const COLUMN_LETTERS = 'abcd';

    /**
     * Describe a section.
     *
     * @param string $id Id, unique in its dashboard.
     * @param int[] $widths The width of each column, from left to right, in parts of the grid.
     * @param bool $keepgaps Whether a column with no blocks keeps its room, out of edit mode.
     */
    public function __construct(
        /** @var string Id, unique in its dashboard. */
        public readonly string $id,
        /** @var int[] The width of each column, from left to right, in parts of the grid. */
        public readonly array $widths,
        /** @var bool Whether a column with no blocks keeps its room, out of edit mode; otherwise the others take it. */
        public readonly bool $keepgaps = false,
    ) {
    }

    /**
     * The section some data describes, or null when its id cannot be one.
     *
     * Widths that do not add up to the grid, or with a column narrower than the least, are split evenly among the same number
     * of columns.
     *
     * @param mixed $data An array or an object with id, widths and keepgaps.
     * @return self|null
     */
    public static function from_data(mixed $data): ?self {
        $data = (array) $data;
        $id = is_string($data['id'] ?? null) ? $data['id'] : '';
        if (!self::valid_id($id)) {
            return null;
        }
        return new self($id, self::clean_widths((array) ($data['widths'] ?? [])), !empty($data['keepgaps']));
    }

    /**
     * Whether a text can be the id of a section.
     *
     * @param string $id The text.
     * @return bool
     */
    public static function valid_id(string $id): bool {
        return (bool) preg_match(self::ID_PATTERN, $id);
    }

    /**
     * A new id, unlike the ones taken.
     *
     * @param string[] $taken The ids of the other sections.
     * @return string
     */
    public static function new_id(array $taken): string {
        do {
            $id = '';
            for ($i = 0; $i < 5; $i++) {
                $id .= chr(ord('a') + random_int(0, 25));
            }
        } while (in_array($id, $taken, true));
        return $id;
    }

    /**
     * Widths that can be used: from one to the most columns, none narrower than the least, adding up to the grid.
     *
     * @param array $widths What was asked for.
     * @return int[]
     */
    public static function clean_widths(array $widths): array {
        $widths = array_values(array_map('intval', $widths));
        $count = max(1, min(self::MAX_COLUMNS, count($widths)));
        $valid = count($widths) === $count && array_sum($widths) === self::GRID
            && min($widths) >= self::MIN_WIDTH;
        return $valid ? $widths : self::even($count);
    }

    /**
     * A number of columns of the same width, the last one taking what is left.
     *
     * @param int $count How many columns.
     * @return int[]
     */
    public static function even(int $count): array {
        $width = intdiv(self::GRID, $count);
        $widths = array_fill(0, $count, $width);
        $widths[$count - 1] += self::GRID - $width * $count;
        return $widths;
    }

    /**
     * The region of one column: the prefix, the id of the section and the letter of the column, such as md-main-a.
     *
     * @param int $index The column, counted from 0.
     * @return string
     */
    public function region(int $index): string {
        return self::REGION_PREFIX . $this->id . '-' . self::COLUMN_LETTERS[$index];
    }

    /**
     * The regions of its columns, from left to right.
     *
     * @return string[]
     */
    public function regions(): array {
        return array_map([$this, 'region'], array_keys($this->widths));
    }

    /**
     * The widths of the columns shown out of edit mode: the room of an empty column goes to the others, in the proportion they
     * had, so the section keeps the whole width, unless the section keeps its gaps, when every column is shown as it is. What
     * rounding leaves goes to the columns that lost the most to it.
     *
     * @param bool[] $filled Whether each column has blocks, from left to right.
     * @return int[] The width of each column shown, by its place counted from 0; none when no column has blocks.
     */
    public function shown_widths(array $filled): array {
        $kept = array_filter($this->widths, fn(int $index): bool => !empty($filled[$index]), ARRAY_FILTER_USE_KEY);
        if ($kept && $this->keepgaps) {
            return $this->widths;
        }
        $total = array_sum($kept);
        if ($total === 0 || $total === self::GRID) {
            return $kept;
        }
        $widths = [];
        $rest = [];
        foreach ($kept as $index => $width) {
            $share = $width * self::GRID / $total;
            $widths[$index] = (int) floor($share);
            $rest[$index] = $share - $widths[$index];
        }
        arsort($rest);
        foreach (array_slice(array_keys($rest), 0, self::GRID - array_sum($widths)) as $index) {
            $widths[$index]++;
        }
        return $widths;
    }

    /**
     * What the database keeps.
     *
     * @return array
     */
    public function to_array(): array {
        return ['id' => $this->id, 'widths' => $this->widths, 'keepgaps' => $this->keepgaps];
    }
}
