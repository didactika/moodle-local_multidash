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
 * The dashboards as the database keeps them: reading them, writing them and keeping their order.
 *
 * Nothing here knows about blocks, about who gets a dashboard or about permissions; see {@see manager} for what has to
 * happen around a change.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class store {
    /** @var string The table of the dashboards. */
    public const TABLE = 'local_multidash_dash';

    /** @var int[] The formats a description can be written in. */
    private const FORMATS = [FORMAT_MOODLE, FORMAT_HTML, FORMAT_PLAIN, FORMAT_MARKDOWN];

    /**
     * A dashboard that exists.
     *
     * @param int $id Id of the dashboard.
     * @return dashboard
     * @throws \dml_missing_record_exception When there is no such dashboard.
     */
    public function get(int $id): dashboard {
        global $DB;

        return dashboard::from_record($DB->get_record(self::TABLE, ['id' => $id], '*', MUST_EXIST));
    }

    /**
     * A dashboard, when it exists.
     *
     * @param int $id Id of the dashboard.
     * @return dashboard|null
     */
    public function find(int $id): ?dashboard {
        global $DB;

        $record = $DB->get_record(self::TABLE, ['id' => $id]);
        return $record ? dashboard::from_record($record) : null;
    }

    /**
     * The dashboards of the site, in their order.
     *
     * @return dashboard[] By id.
     */
    public function site_dashboards(): array {
        global $DB;

        return $this->from_records($DB->get_records_select(self::TABLE, 'ownerid IS NULL', null, 'sortorder ASC, id ASC'));
    }

    /**
     * The dashboards a person made for themselves, in their order.
     *
     * @param int $userid Id of the person.
     * @return dashboard[] By id.
     */
    public function owned_by(int $userid): array {
        global $DB;

        return $this->from_records($DB->get_records(self::TABLE, ['ownerid' => $userid], 'sortorder ASC, id ASC'));
    }

    /**
     * A page of every dashboard that matches a search: the ones of the site in their order, then the ones of each person,
     * newest first. The search is found, without regard to case, in the name, in the description or in the full name of the
     * person a dashboard belongs to.
     *
     * @param string $search The text searched for; empty for every dashboard.
     * @param bool $site Whether the dashboards of the site are wanted.
     * @param bool $own Whether the dashboards people made are wanted.
     * @param int $offset How many dashboards are skipped.
     * @param int $limit How many dashboards are read at most.
     * @return dashboard[] By id.
     */
    public function matching(string $search, bool $site, bool $own, int $offset, int $limit): array {
        global $DB;

        $sql = 'SELECT d.*
                  FROM {' . self::TABLE . '} d
             LEFT JOIN {user} u ON u.id = d.ownerid
                 WHERE ((:site = 1 AND d.ownerid IS NULL) OR (:own = 1 AND d.ownerid IS NOT NULL))
                   AND (' . $DB->sql_like('d.name', ':name', false, false) . '
                        OR ' . $DB->sql_like('d.description', ':description', false, false) . '
                        OR ' . $DB->sql_like($DB->sql_fullname('u.firstname', 'u.lastname'), ':owner', false, false) . ')
              ORDER BY CASE WHEN d.ownerid IS NULL THEN 0 ELSE 1 END, d.sortorder ASC, d.id DESC';
        $params = ['site' => (int) $site, 'own' => (int) $own] + self::search_params($search);
        return $this->from_records($DB->get_records_sql($sql, $params, $offset, $limit));
    }

    /**
     * How many dashboards of the site and of people match a search, as {@see self::matching()} finds them.
     *
     * @param string $search The text searched for; empty for every dashboard.
     * @return int[] site and own.
     */
    public function count_matching(string $search): array {
        global $DB;

        $sql = 'SELECT COALESCE(SUM(CASE WHEN d.ownerid IS NULL THEN 1 ELSE 0 END), 0) AS site,
                       COALESCE(SUM(CASE WHEN d.ownerid IS NULL THEN 0 ELSE 1 END), 0) AS own
                  FROM {' . self::TABLE . '} d
             LEFT JOIN {user} u ON u.id = d.ownerid
                 WHERE ' . $DB->sql_like('d.name', ':name', false, false) . '
                    OR ' . $DB->sql_like('d.description', ':description', false, false) . '
                    OR ' . $DB->sql_like($DB->sql_fullname('u.firstname', 'u.lastname'), ':owner', false, false);
        $counts = $DB->get_record_sql($sql, self::search_params($search));
        return ['site' => (int) $counts->site, 'own' => (int) $counts->own];
    }

    /**
     * The values of the search in the queries of {@see self::matching()}: the text anywhere in each field.
     *
     * @param string $search The text searched for.
     * @return string[]
     */
    private static function search_params(string $search): array {
        global $DB;

        $pattern = '%' . $DB->sql_like_escape(trim($search)) . '%';
        return ['name' => $pattern, 'description' => $pattern, 'owner' => $pattern];
    }

    /**
     * Add a dashboard at the end of the ones of the site or of its owner.
     *
     * @param \stdClass $data Name, description, enabled, the layout and the appearance; what is missing takes the value of
     *     a new dashboard.
     * @param int|null $ownerid The person it belongs to, or null for a dashboard of the site.
     * @return dashboard The new dashboard.
     */
    public function create(\stdClass $data, ?int $ownerid): dashboard {
        global $DB, $USER;

        $record = $this->clean($data);
        $record->ownerid = $ownerid;
        $record->enabled = isset($data->enabled) ? (int) (bool) $data->enabled : 1;
        $record->sortorder = $this->last_place($ownerid) + 1;
        $record->usermodified = (int) $USER->id;
        $record->timecreated = time();
        $record->timemodified = $record->timecreated;
        $record->id = $DB->insert_record(self::TABLE, $record);
        return $this->get($record->id);
    }

    /**
     * The dashboard that stands for the dashboard of Moodle itself, when there is one.
     *
     * @return dashboard|null
     */
    public function standard(): ?dashboard {
        global $DB;

        $record = $DB->get_record(self::TABLE, ['standard' => 1], '*', IGNORE_MULTIPLE);
        return $record ? dashboard::from_record($record) : null;
    }

    /**
     * The dashboard that stands for the dashboard of Moodle itself, made when it is missing: enabled, for everyone and first
     * among the dashboards of the site.
     *
     * @return dashboard
     */
    public function ensure_standard(): dashboard {
        global $DB;

        $record = $DB->get_record(self::TABLE, ['standard' => 1], '*', IGNORE_MULTIPLE);
        if ($record) {
            return dashboard::from_record($record);
        }
        $record = $this->clean((object) ['name' => 'Moodle']);
        $record->standard = 1;
        $record->ownerid = null;
        $record->enabled = 1;
        $record->sortorder = 0;
        $record->usermodified = 0;
        $record->timecreated = time();
        $record->timemodified = $record->timecreated;
        $record->id = $DB->insert_record(self::TABLE, $record);
        return $this->get($record->id);
    }

    /**
     * Change the name, the description, whether it is enabled or the looks of a dashboard.
     *
     * @param int $id Id of the dashboard.
     * @param \stdClass $data What changes; what is missing stays as it is.
     * @return dashboard The dashboard after the change.
     */
    public function update(int $id, \stdClass $data): dashboard {
        global $DB, $USER;

        $current = $DB->get_record(self::TABLE, ['id' => $id], '*', MUST_EXIST);
        if (!empty($current->standard)) {
            // The dashboard of Moodle is changed in Moodle; here it is only enabled or disabled.
            $data = (object) array_intersect_key((array) $data, ['enabled' => true]);
        }
        $record = $this->clean((object) (array_merge((array) $current, (array) $data)));
        $record->id = $id;
        if (isset($data->enabled)) {
            $record->enabled = (int) (bool) $data->enabled;
        }
        $record->usermodified = (int) $USER->id;
        $record->timemodified = time();
        $DB->update_record(self::TABLE, $record);
        return $this->get($id);
    }

    /**
     * Move a dashboard up or down among the ones of the site or of its owner, by as many places as asked, never past the
     * first or the last.
     *
     * @param int $id Id of the dashboard.
     * @param int $places How many places: negative to move it up, positive to move it down.
     */
    public function move(int $id, int $places): void {
        global $DB;

        $dashboard = $this->get($id);
        $siblings = array_values($dashboard->is_site() ? $this->site_dashboards() : $this->owned_by($dashboard->ownerid));
        $ids = array_map(static fn(dashboard $sibling): int => $sibling->id, $siblings);
        $from = array_search($id, $ids, true);
        if ($from === false) {
            return;
        }
        $to = max(0, min(count($ids) - 1, $from + $places));
        if ($to === $from) {
            return;
        }
        array_splice($ids, $from, 1);
        array_splice($ids, $to, 0, [$id]);
        // Every place is written again, so dashboards that shared a place after an import or a copy are told apart too.
        $transaction = $DB->start_delegated_transaction();
        foreach ($ids as $place => $siblingid) {
            $DB->set_field(self::TABLE, 'sortorder', $place + 1, ['id' => $siblingid]);
        }
        $transaction->allow_commit();
    }

    /**
     * Remove the record of a dashboard.
     *
     * @param int $id Id of the dashboard.
     */
    public function delete(int $id): void {
        global $DB;

        $DB->delete_records(self::TABLE, ['id' => $id, 'standard' => 0]);
    }

    /**
     * The fields of a dashboard that people write, each with a value that exists.
     *
     * @param \stdClass $data What was written.
     * @return \stdClass The fields to store.
     */
    private function clean(\stdClass $data): \stdClass {
        $record = (object) ([
            'name' => \core_text::substr(trim((string) ($data->name ?? '')), 0, 255),
            'description' => trim((string) ($data->description ?? '')),
            'descriptionformat' => in_array((int) ($data->descriptionformat ?? FORMAT_HTML), self::FORMATS, true)
                ? (int) $data->descriptionformat : FORMAT_HTML,
            'showtitle' => (int) (bool) ($data->showtitle ?? true),
            'showdescription' => (int) (bool) ($data->showdescription ?? true),
        ] + layout::from_data($data)->to_record());
        foreach (array_keys(style::PROPERTIES) as $property) {
            $record->$property = style::clean($property, $data->$property ?? null);
        }
        return $record;
    }

    /**
     * The place of the last dashboard of the site or of a person.
     *
     * @param int|null $ownerid The person, or null for the dashboards of the site.
     * @return int 0 when there is none.
     */
    private function last_place(?int $ownerid): int {
        global $DB;

        if ($ownerid === null) {
            return (int) $DB->get_field_select(self::TABLE, 'MAX(sortorder)', 'ownerid IS NULL');
        }
        return (int) $DB->get_field(self::TABLE, 'MAX(sortorder)', ['ownerid' => $ownerid]);
    }

    /**
     * The dashboards a list of records describes.
     *
     * @param \stdClass[] $records Records of local_multidash_dash.
     * @return dashboard[] By id.
     */
    private function from_records(array $records): array {
        return array_map([dashboard::class, 'from_record'], $records);
    }
}
