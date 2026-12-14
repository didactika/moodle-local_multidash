/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who sees a dashboard of the site, told in a few soft badges, each in the colour of its kind: everyone, or the roles, the
 * cohorts, the people and whatever other plugins add, with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {Icon} from '../common/ui';
import type {DashboardRow, Text} from '../../types';

/** How many badges a row shows before it counts the rest. */
const SHOWN = 3;

/** The icon and colour of the kinds Moodle has; the kinds other plugins add take the last ones. */
const KINDS: Record<string, {icon: string; tone: string}> = {
    all: {icon: 'i/users', tone: 'primary'},
    role: {icon: 'i/assignroles', tone: 'info'},
    cohort: {icon: 'i/cohort', tone: 'success'},
    user: {icon: 'i/user', tone: 'warning'},
};
const OTHER = {icon: 'i/users', tone: 'secondary'};

/**
 * Who sees a dashboard.
 *
 * @param props The row and the texts.
 * @returns The badges.
 */
const Audience = ({row, text}: {row: DashboardRow; text: Text}) => {
    if (row.everyone) {
        return <span className="badge badge-soft rounded-pill text-bg-primary">
            <Icon name="i/users" text={text} /> {text('audience_all_badge')}
        </span>;
    }
    if (row.audience.length === 0) {
        return <span className="badge badge-soft rounded-pill text-bg-warning">
            <Icon name="i/warning" text={text} /> {text('audience_nobody')}
        </span>;
    }
    const more = Math.max(0, row.audience.length - SHOWN) + row.audienceMore;
    return <span className="d-flex flex-wrap gap-1">
        {row.audience.slice(0, SHOWN).map((item) => {
            const kind = KINDS[item.type] ?? OTHER;
            return <span key={`${item.type}:${item.label}`} className={`badge badge-soft rounded-pill text-bg-${kind.tone}`}
                title={item.typelabel}>
                <Icon name={kind.icon} text={text} /> {item.label}
            </span>;
        })}
        {more > 0 && <span className="badge badge-soft rounded-pill text-bg-secondary" title={text('audience_more_title', more)}>
            {text('audience_more', more)}
        </span>}
    </span>;
};

export default Audience;
