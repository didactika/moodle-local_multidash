/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who gets a dashboard of the site, told in a few badges: everyone, or the roles, the cohorts and the people it is given to,
 * with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {Icon} from '../../ds/ui';
import type {AudienceItem, DashboardRow, Text} from '../../types';

/** How many badges a row shows before it counts the rest. */
const SHOWN = 3;

/** The icon of each kind of audience. */
const ICONS: Record<AudienceItem['type'], string> = {role: 'i/assignroles', cohort: 'i/cohort', user: 'i/user'};

/**
 * Who gets a dashboard.
 *
 * @param props The row and the texts.
 * @returns The badges.
 */
const Audience = ({row, text}: {row: DashboardRow; text: Text}) => {
    if (row.everyone) {
        return <span className="badge rounded-pill text-bg-primary"><Icon name="i/users" text={text} /> {text('audience_all_badge')}</span>;
    }
    if (row.audience.length === 0) {
        return <small className="text-muted">{text('audience_nobody')}</small>;
    }
    const more = Math.max(0, row.audience.length - SHOWN) + row.audienceMore;
    return <span className="d-flex flex-wrap gap-1">
        {row.audience.slice(0, SHOWN).map((item) => <span key={`${item.type}:${item.label}`} className="badge rounded-pill text-bg-secondary"
            title={text(`audience_type_${item.type}`)}>
            <Icon name={ICONS[item.type]} text={text} /> {item.label}
        </span>)}
        {more > 0 && <span className="badge rounded-pill text-bg-secondary border" title={text('audience_more_title', more)}>
            {text('audience_more', more)}
        </span>}
    </span>;
};

export default Audience;
