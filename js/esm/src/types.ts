/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The types the pages of the plugin share.
 *
 * @module     local_multidash/types
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Looks a text of the page up, with its values in place. */
export type Text = (name: string, value?: string | number | Record<string, string | number>) => string;

/** A list of dashboards: the ones of the site, the ones the person made, or every one of them. */
export type Scope = 'site' | 'own' | 'all';

/** A rule of who can see a dashboard: a kind of audience and one of its targets. */
export interface AudienceItem {
    /** The kind: all, role, cohort, user or one another plugin adds. */
    type: string;
    /** What people call the kind. */
    typelabel: string;
    /** The name of the target. */
    label: string;
}

/** One dashboard in a list. */
export interface DashboardRow {
    id: number;
    name: string;
    description: string;
    layoutLabel: string;
    enabled: boolean;
    /** Whether it is a dashboard of the site. */
    site: boolean;
    /** Whether it is the dashboard of Moodle itself, which Moodle edits and which is never removed. */
    standard: boolean;
    /** The person it belongs to, in the list of every dashboard. */
    owner: string;
    blocks: number;
    everyone: boolean;
    audience: AudienceItem[];
    /** How many more rules there are than the ones named. */
    audienceMore: number;
    modified: string;
    canEdit: boolean;
    canDelete: boolean;
    canAssign: boolean;
    canToggle: boolean;
    canDuplicate: boolean;
    viewUrl: string;
    editUrl: string;
    /** Whether it is the personal dashboard of someone else, in the list of every dashboard. */
    others: boolean;
    /** Whether its owner can be told that it is deleted. */
    notifiable: boolean;
    /** Whether its export holds data of people. */
    people: boolean;
}

/** A row as the server writes it. */
export interface ServerRow {
    id: number;
    name: string;
    description: string;
    layoutlabel: string;
    enabled: boolean;
    site: boolean;
    standard: boolean;
    owner: string;
    blocks: number;
    everyone: boolean;
    audience: AudienceItem[];
    audiencemore: number;
    modified: string;
    canedit: boolean;
    candelete: boolean;
    canassign: boolean;
    cantoggle: boolean;
    canduplicate: boolean;
    viewurl: string;
    editurl: string;
    others: boolean;
    notifiable: boolean;
    people: boolean;
}

/** What the server gives the list of dashboards. */
export interface DashboardsProps {
    scope: Scope;
    strings: Record<string, string>;
    /** Where a new dashboard is made, where the dashboard of the person is and where dashboards are downloaded, when the list
     * links to them. */
    urls: {create?: string; home?: string; export?: string};
    /** Whether the person may import dashboards from a file into this list. */
    canImport: boolean;
    /** The sizes of page the list offers; the first one is the default. */
    perPageOptions: number[];
}

/** A page of a list, which the server searches, filters and pages. */
export interface ServerPage {
    rows: DashboardRow[];
    /** How many dashboards match. */
    total: number;
    /** The page given, counted from 0. */
    page: number;
    /** How many dashboards match the search with each filter, the empty one being every dashboard. */
    counts: Record<string, number>;
    /** Whether the list has a dashboard the person may download. */
    exportable: boolean;
    /** Whether the download of the whole list holds data of people. */
    exportPeople: boolean;
    /** Whether a notice asked for with a deletion could not be sent. */
    noticeFailed?: boolean;
    /** The list of the page. */
    scope: Scope;
}

/** A dashboard of a file being imported, as the review shows it. */
export interface ImportDashboard {
    /** Its place in the file. */
    index: number;
    name: string;
    description: string;
    sections: number;
    /** How many of its blocks this site has. */
    blocks: number;
    enabled: boolean;
    /** The refs of the targets of who can see it. */
    audience: number[];
    /** What will not come across as it was. */
    warnings: string[];
}

/** A target of who can see the dashboards of a file: a role, a cohort or a person of the site the file came from. */
export interface ImportTarget {
    ref: number;
    type: string;
    typelabel: string;
    label: string;
    /** Whether this site has it. */
    found: boolean;
    /** What may replace it when this site does not have it. */
    choices: {id: number; label: string}[];
}

/** What importing a file would do. */
export interface ImportPlan {
    dashboards: ImportDashboard[];
    targets: ImportTarget[];
    /** What applies to the whole file. */
    notes: string[];
}

/** What the first step of an import answers: the file, kept in a draft area, and its plan. */
export interface ImportUpload {
    draftid: number;
    filename: string;
    plan: ImportPlan;
}

/** One button of the bar of edit mode that opens a dialog. */
export interface DialogButton {
    key: string;
    label: string;
    title: string;
    /** The dynamic form the dialog opens, with its namespace. */
    formclass: string;
    /** The icon, as Moodle draws it. */
    icon: string;
    /** The theme colour of the icon. */
    colour: string;
    /** Id of the dashboard. */
    id: number;
}

/** What the server gives the buttons that open dialogs. */
export interface DialogButtonsProps {
    dialogs: DialogButton[];
    /** What the page says once a dialog was saved. */
    saved: string;
}

/** One section of a dashboard: its id, the widths of its columns on the grid and whether an empty column keeps its room. */
export interface Section {
    /** Id of the section; empty for one the server has not kept yet. */
    id: string;
    widths: number[];
    /** Whether a column with no blocks keeps its room out of edit mode; otherwise the others take it. */
    keepgaps?: boolean;
}

/** The design of a dashboard, besides its sections. */
export interface Design {
    showtitle: boolean;
    showdescription: boolean;
    /** How wide the dashboard is: full, limited or the share of the page it takes, in percent. */
    width: string;
    drawer: boolean;
    surface: string;
    density: string;
    accent: string;
}

/** One value of a property of the design, with what people call it. */
export interface Option {
    value: string;
    label: string;
}

/** What the server gives the tools of edit mode. */
export interface EditToolsProps {
    id: number;
    /** The name of the dashboard, as it was written. */
    name: string;
    sections: Section[];
    /** The ids of the hidden sections the page keeps ready to be added. */
    spares: string[];
    /** The splits offered for a section, as lists of widths. */
    presets: number[][];
    /** The most sections and columns, the least width of a column and the parts of the grid. */
    limits: {sections: number; columns: number; width: number; grid: number; minpercent: number; maxpercent: number};
    design: Design;
    /** The values of each property of the design. */
    options: Record<'width' | 'surface' | 'density' | 'accent', Option[]>;
    strings: Record<string, string>;
}
