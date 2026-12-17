/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The search and the filters of a list of dashboards: a chip for each part of the list, with how many dashboards it holds, and
 * the button that clears them.
 *
 * @module     local_multidash/components/dashboards/ListFilters
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {tooltip} from '../../engine/tooltip';
import type {Scope, Text} from '../../types';
import {Icon, SearchBox} from '../common/ui';

/**
 * The search and the filters of a list.
 *
 * @param props The list, its filters, the one chosen (an empty text for every row), how many dashboards answer to each, what the
 * search holds, whether anything narrows the list, what to do on each change and the texts.
 * @returns The search and the filters.
 */
const ListFilters = ({scope, filters, status, counts, search, narrowed, onSearch, onFilter, onReset, text}: {
    scope: Scope;
    filters: string[];
    status: string;
    counts: Record<string, number>;
    search: string;
    narrowed: boolean;
    onSearch: (value: string) => void;
    onFilter: (filter: string) => void;
    onReset: () => void;
    text: Text;
}) => <div className="d-flex align-items-center justify-content-between gap-3" data-region="filters">
    <div className="d-flex align-items-center gap-2 flex-grow-1">
        <SearchBox value={search} onChange={onSearch} label={text(`filter_name_${scope}`)} text={text} />
    </div>
    <div className="d-flex align-items-center gap-2 flex-shrink-0">
        {filters.length > 0 && <div className="d-flex flex-wrap align-items-center gap-2" role="group"
            aria-label={text(`filter_label_${scope}`)} data-region="chips">
            {['', ...filters].map((filter) => {
                const pressed = status === filter;
                return <button key={filter || 'all'} type="button"
                    className={`btn btn-sm btn-outline-secondary rounded-pill${pressed ? ' active' : ''}`}
                    aria-pressed={pressed} data-filter={filter || 'all'} onClick={() => onFilter(filter)}>
                    {filter ? text(`filter_${filter}`) : text('core_all')}{' '}
                    <span className="badge rounded-pill text-bg-primary" data-region="chip-count">{counts[filter] ?? 0}</span>
                </button>;
            })}
        </div>}
        <button type="button" className={`btn btn-link btn-icon${narrowed ? ' text-primary' : ''}`}
            data-action="clearfilters" disabled={!narrowed} ref={tooltip} aria-label={text('filters_reset')} onClick={onReset}>
            <Icon name="i/reload" text={text} />
        </button>
    </div>
</div>;

export default ListFilters;
