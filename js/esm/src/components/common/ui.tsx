/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The pieces the screens of the plugin are made of, drawn with the classes of Bootstrap and Moodle:
 * the icon, the search, the menu with the shape of a select, the pager, the box of a table, the dialog and what a list says when
 * it has nothing.
 *
 * @module     local_multidash/components/common/ui
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {useCallback, useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import type {ReactNode, RefObject} from 'react';
import {createPortal} from 'react-dom';
import {lastPage, pageRange} from '../../lib/paging';
import type {Text} from '../../types';
import {place as float} from '../../lib/float';
import {dropTooltips, keepClosed, tooltip} from '../../engine/tooltip';

/** The icons already read from the markup the server wrote, by that markup. */
const ICONS = new Map<string, {tag: string; className: string; src: string}>();

/**
 * A Moodle icon, drawn by the server with the icon map of the theme. Its element (a font icon or an image) is drawn as it is,
 * with no wrapper, so the styles that size an icon inside a button or a box reach it.
 *
 * @param props The icon id and the texts of the page, where the server put the icon.
 * @returns The icon.
 */
export function Icon({name, text}: {name: string; text: Text}) {
    const html = text(`pix:${name}`);
    let icon = ICONS.get(html);
    if (!icon) {
        const element = new DOMParser().parseFromString(html, 'text/html').body.firstElementChild;
        icon = {
            tag: element?.tagName.toLowerCase() === 'img' ? 'img' : 'i',
            className: element?.getAttribute('class') ?? 'icon',
            src: element?.getAttribute('src') ?? '',
        };
        ICONS.set(html, icon);
    }
    return icon.tag === 'img'
        ? <img className={icon.className} src={icon.src} alt="" aria-hidden="true" />
        : <i className={icon.className} aria-hidden="true" />;
}

/**
 * The search of a list: the magnifier inside the field.
 *
 * @param props The text, what to do when it changes and the labels.
 * @returns The search.
 */
export function SearchBox({value, onChange, label, text}: {
    value: string;
    onChange: (value: string) => void;
    label: string;
    text: Text;
}) {
    const id = useId();
    return <div className="position-relative" role="search">
        <Icon name="a/search" text={text} />
        <label className="visually-hidden" htmlFor={id}>{label}</label>
        <input
            className="form-control"
            type="search"
            id={id}
            value={value}
            placeholder={label}
            autoComplete="off"
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
        />
        {/* A round icon button empties the field: the cross the browser draws is not a button and does not follow the theme. */}
        {value !== '' && <button type="button" className="btn btn-link btn-icon btn-sm" data-action="clear-search"
            ref={tooltip} aria-label={text('filter_clear')} onClick={(event) => {
                onChange('');
                event.currentTarget.parentElement?.querySelector<HTMLInputElement>('input')?.focus();
            }}>
            <Icon name="e/cancel" text={text} />
        </button>}
    </div>;
}

/**
 * A menu with the shape of a select: a button that says what is chosen and, under it, whatever the menu holds.
 *
 * A menu that filters the list does not offer its base state as one more choice: the button says it while nothing is chosen, and
 * once something is, the arrow of the button becomes a cross (onClear) that takes the filter back to it.
 *
 * @param props What the button says, whether something is chosen, how to clear it, how the menu lines up and what it holds.
 * @returns The button and, while it is open, the menu.
 */
export function Menu({button, label, name, active = false, small = false, place = '', icon = false, buttonClass = '',
    disabled = false, onClear, text, children}: {
    button: ReactNode;
    /** The menu opens from an icon button, as the menu of a row, instead of a select; its tooltip says what it is. */
    icon?: boolean;
    /** The classes of a button of another shape, as an action button that opens a menu. */
    buttonClass?: string;
    disabled?: boolean;
    name?: string;
    label: string;
    active?: boolean;
    small?: boolean;
    place?: '' | 'end' | 'up';
    onClear?: () => void;
    text?: Text;
    children: (close: () => void) => ReactNode;
}) {
    const clearable = active && onClear !== undefined;
    const clear = text ? `${text('filter_clear')}: ${label}` : label;
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLSpanElement>(null);
    const toggle = useRef<HTMLButtonElement | null>(null);
    const id = useId();
    const buttonRef = useCallback((element: HTMLButtonElement | null) => {
        toggle.current = element;
        return icon ? tooltip(element) : undefined;
    }, [icon]);

    // A menu in a box that scrolls, as the menu of a row, floats next to its button so the box never cuts it.
    useLayoutEffect(() => {
        if (root.current) {
            float(root.current);
        }
    }, [open]);

    // The tooltip of the button goes away while its menu is open, and does not come back even if the pointer goes over the button
    // again, so it does not cover the menu.
    useEffect(() => {
        const button = toggle.current;
        if (!open || !button) {
            return undefined;
        }
        dropTooltips(button);
        button.addEventListener('show.bs.tooltip', keepClosed);
        return () => button.removeEventListener('show.bs.tooltip', keepClosed);
    }, [open]);

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const outside = (event: PointerEvent): void => {
            if (!root.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        // On the window and in the capture phase, before Bootstrap 5 reads the keys of every dropdown menu of the page, which fails
        // for a menu that no button of its own opens.
        const keys = (event: KeyboardEvent): void => {
            if (event.key === 'Escape') {
                event.stopPropagation();
                setOpen(false);
                toggle.current?.focus();
            }
        };
        // A floating menu would stay behind while its row scrolls away, so scrolling the box of its table or the page, or resizing
        // the window, closes it.
        const scrolled = (event: Event): void => {
            const table = root.current?.closest('.table-responsive');
            const box = event.target instanceof Element ? event.target : null;
            if (table && (!box || box.contains(table))) {
                setOpen(false);
            }
        };
        const resized = (): void => setOpen(false);
        document.addEventListener('pointerdown', outside, true);
        window.addEventListener('keydown', keys, true);
        document.addEventListener('scroll', scrolled, true);
        window.addEventListener('resize', resized);
        return () => {
            document.removeEventListener('pointerdown', outside, true);
            window.removeEventListener('keydown', keys, true);
            document.removeEventListener('scroll', scrolled, true);
            window.removeEventListener('resize', resized);
        };
    }, [open]);

    return <span className={`${place === 'up' ? 'dropup' : 'dropdown'} d-inline-flex`} data-menu={name ?? ''} ref={root}>
        <button
            ref={buttonRef}
            type="button"
            className={buttonClass || (icon ? 'btn btn-link btn-icon btn-sm'
                : `form-select${small ? ' form-select-sm' : ''}${active ? ' border-primary' : ''}`)}
            disabled={disabled}
            aria-label={label}
            aria-haspopup="true"
            aria-expanded={open}
            aria-controls={open ? id : undefined}
            onClick={() => setOpen(!open)}
        >{button}</button>
        {clearable && <button
            type="button"
            className="btn btn-link p-0" data-menu-clear
            ref={tooltip}
            aria-label={clear}
            onClick={() => {
                setOpen(false);
                onClear();
                toggle.current?.focus();
            }}
        >{text && <Icon name="e/cancel" text={text} />}</button>}
        {open && <div id={id} className={`dropdown-menu show${place === 'end' ? ' dropdown-menu-end' : ''}`} role="group"
            aria-label={label}>
            {children(() => {
                setOpen(false);
                toggle.current?.focus();
            })}
        </div>}
    </span>;
}

/**
 * The foot of a list: the size of the page in a menu with the shape of a select, the rows shown and the four
 * arrows (first, previous, next and last page).
 *
 * @param props The page, how many per page, the total and what to do.
 * @returns The foot.
 */
export function Pager({page, perpage, total, options, disabled, text, onChange}: {
    page: number;
    perpage: number;
    total: number;
    /** The sizes of page the list offers. */
    options: number[];
    disabled?: boolean;
    text: Text;
    onChange: (changes: {page?: number; perpage?: number}) => void;
}) {
    if (total === 0) {
        // An empty list has no pages: its empty state says so.
        return null;
    }
    const {from, to} = pageRange(page, perpage, total);
    // The four arrows are always drawn; the ones that lead nowhere are disabled, so the row never changes width.
    const last = lastPage(perpage, total);
    const arrows = [
        {name: 'pagination_first', icon: 't/angles-left', to: 0, off: page === 0},
        {name: 'pagination_previous', icon: 'i/previous', to: page - 1, off: page === 0},
        {name: 'pagination_next', icon: 'i/next', to: page + 1, off: page >= last},
        {name: 'pagination_last', icon: 't/angles-right', to: last, off: page >= last},
    ];
    return <div className="table-foot" data-region="foot">
        <div data-region="pager" className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-2">
                <span aria-hidden="true">{text('pagination_per_page')}</span>
                <Menu
                    name="perpage"
                    small
                    place="up"
                    label={text('pagination_per_page')}
                    button={String(perpage)}
                >
                    {(close) => options.map((size) => <button
                        key={size}
                        type="button"
                        className={`dropdown-item${size === perpage ? ' active' : ''}`}
                        aria-pressed={size === perpage}
                        disabled={disabled}
                        onClick={() => {
                            close();
                            onChange({perpage: size, page: 0});
                        }}
                    >{String(size)}</button>)}
                </Menu>
            </div>
            <div className="d-flex flex-wrap align-items-center gap-3">
                <span className="text-nowrap" role="status" data-region="range">
                    <b>{from}–{to}</b> {text('pagination_of', total)}
                </span>
                <div className="btn-group" role="group" aria-label={text('pagination_label')}>
                    {arrows.map((arrow) => <button
                        key={arrow.name}
                        type="button"
                        className="btn btn-outline-secondary btn-sm btn-icon"
                        disabled={disabled || arrow.off}
                        ref={tooltip}
                        aria-label={text(arrow.name)}
                        onClick={() => onChange({page: arrow.to})}
                    >
                        <Icon name={arrow.icon} text={text} />
                    </button>)}
                </div>
            </div>
        </div>
    </div>;
}

/** The least height of the box of a table, in pixels (18rem), however short the window is. */
const TABLE_MIN = 288;

/**
 * The room the page keeps under a card, down to its end, in pixels: the margin of the card, the bottom padding, border and margin
 * of each box around it, and what comes after each of them. A card that ends that far above the bottom of the window leaves the
 * page nothing to scroll.
 *
 * @param card The card.
 * @param after Whether what comes after each box, such as the footer of the page, counts.
 * @returns The room.
 */
const roomUnder = (card: HTMLElement, after: boolean): number => {
    const size = (value: string): number => parseFloat(value) || 0;
    let room = 0;
    for (let node: HTMLElement | null = card; node && node !== document.body; node = node.parentElement) {
        const style = getComputedStyle(node);
        room += size(style.marginBottom) + (node === card ? 0 : size(style.paddingBottom) + size(style.borderBottomWidth));
        for (let next = after ? node.nextElementSibling : null; next; next = next.nextElementSibling) {
            const its = getComputedStyle(next);
            if (its.display !== 'none' && its.float === 'none' && !['absolute', 'fixed'].includes(its.position)) {
                room += next.getBoundingClientRect().height + size(its.marginTop) + size(its.marginBottom);
            }
        }
    }
    return room;
};

/**
 * The height of the box of a table: what is left of the window from where the box starts, less what comes under it in its card
 * (the pager) and the room the page keeps under the card, so on a computer the filters, the table and the pager fit the window
 * without scrolling the page. It is one height
 * whatever the table holds, measured again when the window changes size or what is above it moves it.
 *
 * @param box The box of the table.
 */
export function useFitHeight(box: RefObject<HTMLElement | null>): void {
    useLayoutEffect(() => {
        const fit = (): void => {
            const element = box.current;
            // While the empty state takes the place of the rows, the box keeps the height measured while they were shown.
            if (!element || element.querySelector('[data-region="empty"]')) {
                return;
            }
            const rect = element.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            // What comes under the box inside its card, such as the pager, wherever it sits.
            const frame = element.closest<HTMLElement>('.card');
            const card = frame?.getBoundingClientRect();
            // The line of the card stays under the empty state, so it is not part of what the empty state takes the place of.
            const line = frame ? parseFloat(getComputedStyle(frame).borderBottomWidth) || 0 : 0;
            const below = card ? Math.max(0, card.bottom - rect.bottom - line) : 0;
            const left = window.innerHeight - top - below - line;
            const fits = left - roomUnder(frame ?? element, true);
            // With a footer too tall for the window the page scrolls whatever the table does, so the table leaves it no room.
            const height = Math.max(TABLE_MIN, fits < TABLE_MIN ? left - roomUnder(frame ?? element, false) : fits);
            // On the card, so the empty state that may take the place of the table and of its pager has the same height.
            const holder = frame ?? element;
            holder.style.setProperty('--lmd-table-h', height + 'px');
            // The height of the pager as a number of pixels, which the styles turn into a length; with no script it is 0.
            holder.style.setProperty('--lmd-foot-n', String(below));
        };
        fit();
        // Measured again when the window changes size, or when what is above the box finishes drawing and moves it.
        const observer = new ResizeObserver(() => fit());
        observer.observe(document.body);
        const card = box.current?.closest('.card');
        if (card) {
            observer.observe(card);
        }
        window.addEventListener('resize', fit);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', fit);
        };
    }, []);
}

/**
 * The box a table lives in: it keeps one height whatever the table holds, the room the window leaves it, and scrolls inside it;
 * with nothing to show it holds the empty state instead of the table.
 *
 * @param props Whether it is loading, the empty state when there is nothing to show, and the table.
 * @returns The box.
 */
export function TableBox({busy, empty, children}: {busy: boolean; empty: ReactNode; children: ReactNode}) {
    const box = useRef<HTMLDivElement>(null);
    useFitHeight(box);
    return <div ref={box} className="table-responsive" data-region="tablewrap" aria-busy={busy}>
        {empty || children}
    </div>;
}

/**
 * What a list says when it has nothing to show or could not load: its icon, the message and, when something can be done, its
 * button.
 *
 * @param props The icon, the message and the action.
 * @returns The state.
 */
export function Empty({icon, message, action, onAction, text}: {
    icon: string;
    message: string;
    action?: string;
    onAction?: () => void;
    text: Text;
}) {
    return <div className="d-flex flex-column align-items-center gap-2 px-4 py-5 text-center" data-region="empty" role="status">
        <span className="icon-box"><Icon name={icon} text={text} /></span>
        <p className="text-muted mb-0">{message}</p>
        {action && onAction && <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onAction}>
            {action}
        </button>}
    </div>;
}

/**
 * A dialog as Moodle and Bootstrap draw it: the focus enters on its close button and goes back where it was when it closes, and
 * Escape or a click outside it closes it.
 *
 * @param props The title, its icon and the colour of the icon, the body, the buttons of its foot (a Close button when none),
 * whether it is wide, what to do on closing and the texts.
 * @returns The dialog.
 */
export function Dialog({title, icon, tone = 'primary', children, footer, large = false, onClose, text}: {
    title: string;
    icon?: string;
    tone?: string;
    children: ReactNode;
    footer?: ReactNode;
    /** Whether it is as wide as the large dialogs of Moodle, for what has a lot to read. */
    large?: boolean;
    onClose: () => void;
    text: Text;
}) {
    const root = useRef<HTMLDivElement>(null);
    const titleId = useId();
    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null;
        document.body.classList.add('modal-open');
        root.current?.querySelector<HTMLElement>('.modal-footer .btn')?.focus();
        return () => {
            document.body.classList.remove('modal-open');
            previous?.focus();
        };
    }, []);
    return createPortal(<>
        <div
            ref={root}
            className="modal show d-block lmd"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            onKeyDown={(event) => event.key === 'Escape' && onClose()}
            onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
            <div className={`modal-dialog modal-dialog-scrollable${large ? ' modal-lg' : ''}`}>
                <div className="modal-content">
                    <div className="modal-header">
                        {icon && <span className={`icon-box text-${tone}`}><Icon name={icon} text={text} /></span>}
                        <h5 className="modal-title" id={titleId}>{title}</h5>
                        <button type="button" className="btn-close" aria-label={text('core_closebuttontitle')} onClick={onClose} />
                    </div>
                    <div className="modal-body">{children}</div>
                    <div className="modal-footer">
                        {footer ?? <button type="button" className="btn btn-secondary" onClick={onClose}>
                            {text('core_closebuttontitle')}
                        </button>}
                    </div>
                </div>
            </div>
        </div>
        <div className="modal-backdrop show" />
    </>, document.body);
}

/** The least width of the column of the names, in pixels (7rem): in a narrower box the table scrolls sideways. */
const NAME_MIN = 112;

/**
 * Keeps the columns of a table still: once the table has rows, the width the browser gives each column is measured and kept, so a
 * filter, a sort or another page never moves them. They are measured again only when the box of the table changes width. The
 * column of the names, the headers of the rows, takes what the others leave, since its texts are cut with an ellipsis: the table
 * fits its box until that column is down to its least width.
 *
 * @param table The table.
 * @param ready Whether the table has its first rows.
 */
export function useStableColumns(table: RefObject<HTMLTableElement | null>, ready: boolean): void {
    useLayoutEffect(() => {
        const element = table.current;
        const box = element?.parentElement;
        if (!element || !box || !ready) {
            return undefined;
        }
        const freeze = (): void => {
            const heads = Array.from(element.tHead?.rows[0]?.cells ?? []);
            const first = element.tBodies[0]?.rows[0];
            element.style.tableLayout = '';
            element.style.minWidth = '';
            heads.forEach((head) => {
                head.style.width = '';
            });
            const widths = heads.map((head) => head.getBoundingClientRect().width);
            const names = first ? Array.from(first.cells).findIndex((cell) => cell.matches('th[scope="row"]')) : -1;
            let others = 0;
            heads.forEach((head, index) => {
                const kept = index !== names;
                head.style.width = kept ? `${widths[index]}px` : '';
                others += kept ? widths[index] : 0;
            });
            element.style.minWidth = names < 0 ? '' : `${Math.ceil(others) + NAME_MIN}px`;
            element.style.tableLayout = 'fixed';
            // The first column stays in sight on a phone only while the table really scrolls sideways.
            box.toggleAttribute('data-scrolls', box.scrollWidth > box.clientWidth + 1);
        };
        freeze();
        let width = box.clientWidth;
        const observer = new ResizeObserver(() => {
            if (Math.abs(box.clientWidth - width) > 1) {
                width = box.clientWidth;
                freeze();
            }
        });
        observer.observe(box);
        return () => observer.disconnect();
    }, [ready]);
}
