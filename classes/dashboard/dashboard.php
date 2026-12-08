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
 * One dashboard: a page of blocks with an arrangement and a look.
 *
 * A dashboard of the site has no owner, lives in the system context and is given to people. A dashboard a person made is
 * theirs alone and lives in their own context. The blocks of both are ordinary Moodle blocks of the dashboard page type,
 * kept apart by a subpage of their own.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class dashboard {
    /** @var string What the subpage of every dashboard starts with, which no page of Moodle itself uses. */
    public const SUBPAGE_PREFIX = 'mdash-';

    /**
     * Describe a dashboard.
     *
     * @param int $id Id.
     * @param string $name Name, as it was written.
     * @param string $description What it is for, as it was written.
     * @param int|null $ownerid The person it belongs to, or null for a dashboard of the site.
     * @param bool $enabled Whether people can use it.
     * @param int $sortorder Place among the dashboards of the site or of its owner.
     * @param string $layout Name of its arrangement.
     * @param string $header How its header is drawn.
     * @param string $surface How its blocks are drawn.
     * @param string $density How close its blocks sit.
     * @param string $accent The theme colour that marks it.
     * @param string $width How wide it is.
     * @param int $timemodified When it was last changed.
     */
    public function __construct(
        /** @var int Id. */
        public readonly int $id,
        /** @var string Name, as it was written. */
        public readonly string $name,
        /** @var string What it is for, as it was written. */
        public readonly string $description,
        /** @var int|null The person it belongs to, or null for a dashboard of the site. */
        public readonly ?int $ownerid,
        /** @var bool Whether people can use it. */
        public readonly bool $enabled,
        /** @var int Place among the dashboards of the site or of its owner. */
        public readonly int $sortorder,
        /** @var string Name of its arrangement. */
        public readonly string $layout,
        /** @var string How its header is drawn. */
        public readonly string $header,
        /** @var string How its blocks are drawn. */
        public readonly string $surface,
        /** @var string How close its blocks sit. */
        public readonly string $density,
        /** @var string The theme colour that marks it. */
        public readonly string $accent,
        /** @var string How wide it is. */
        public readonly string $width,
        /** @var int When it was last changed. */
        public readonly int $timemodified,
    ) {
    }

    /**
     * The dashboard a record of the database describes.
     *
     * @param \stdClass $record Record of local_multidash_dash.
     * @return self
     */
    public static function from_record(\stdClass $record): self {
        return new self(
            (int) $record->id,
            (string) $record->name,
            (string) ($record->description ?? ''),
            $record->ownerid === null ? null : (int) $record->ownerid,
            (bool) $record->enabled,
            (int) $record->sortorder,
            layout::clean($record->layout),
            style::clean('header', $record->header),
            style::clean('surface', $record->surface),
            style::clean('density', $record->density),
            style::clean('accent', $record->accent),
            style::clean('width', $record->width),
            (int) $record->timemodified,
        );
    }

    /**
     * Whether it is a dashboard of the site, which is given to people, and not one a person made for themselves.
     *
     * @return bool
     */
    public function is_site(): bool {
        return $this->ownerid === null;
    }

    /**
     * The subpage that keeps its blocks apart from the blocks of every other dashboard.
     *
     * @return string
     */
    public function subpage(): string {
        return self::SUBPAGE_PREFIX . $this->id;
    }

    /**
     * The context its blocks live in: the system for a dashboard of the site, its owner for a personal one.
     *
     * @return \context
     */
    public function context(): \context {
        return $this->is_site() ? \context_system::instance() : \context_user::instance($this->ownerid);
    }

    /**
     * The name, ready to be shown.
     *
     * @return string
     */
    public function display_name(): string {
        return format_string($this->name, true, ['context' => \context_system::instance()]);
    }

    /**
     * The description, ready to be shown.
     *
     * @return string
     */
    public function display_description(): string {
        return format_string($this->description, true, ['context' => \context_system::instance()]);
    }
}
