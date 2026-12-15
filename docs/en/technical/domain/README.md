---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Domain model

## Purpose

Moodle gives everyone the same Dashboard. Multiple dashboards lets a site prepare several dashboards of blocks, each laid out in sections and columns and with its own design, give each one to the people it is for, and let people change between them or make their own. This model names the concepts behind that.

## Hierarchy of entities

The vertical position of an entity expresses its importance to the project objective. It is not UML inheritance or composition.

| Level | Meaning | Entities | Why they are here |
| --- | --- | --- | --- |
| 1 | Core: the project cannot exist without them | Dashboard | The plugin exists to keep several dashboards. |
| 2 | Structural: depend directly on the core | Layout, Audience rule, Block | A dashboard is laid out, given to people and filled with blocks. |
| 3 | Detail: qualify or specialise level 2 | Section, Design, Audience type, Choice | They split the layout, style the page, define who a rule matches and keep what each person chose. |
| 4 | Support: catalogues, audit, configuration | Exchange file, Settings | They carry dashboards between sites and set the behaviour of the site. |

## Diagrams

![Domain model](./domain-model.svg)

## Entity dictionary

| Entity | Level | Definition | Key attributes | Omitted attributes and why |
| --- | --- | --- | --- | --- |
| Dashboard | 1 | A page of blocks with a name, a description, a status and an order. It is of the site (no owner), personal (an owner), or **Moodle dashboard**, the standard one. | `name`, `ownerid`, `standard`, `enabled`, `sortorder` | The rest are in the [data model](../design/data-model/data-model.svg). |
| Layout | 2 | The sections of a dashboard, its page width and whether it keeps the block drawer. | `sections`, `width`, `drawer` | It is kept in the dashboard. |
| Audience rule | 2 | One kind of audience and one target (a role, a cohort, a person, or none for everyone) that may see a dashboard of the site. | `targettype`, `targetid` |  |
| Block | 2 | A block of Moodle placed in a column or in the drawer of a dashboard. | region `md-<section>-<column>` or `side-pre`, weight | It is a block instance of Moodle. |
| Section | 3 | A row of the dashboard split into 1 to 4 columns on a grid of 12. | `id`, `widths` | It is a value inside the layout. |
| Design | 3 | Title and description shown or not, frame of the blocks, space between them and colour. | `showtitle`, `showdescription`, `surface`, `density`, `accent` | It is kept in the dashboard. |
| Audience type | 3 | A kind of audience: everyone, role, cohort, user, or one added by another plugin. It says who matches and how a target travels between sites. | name | It is a class, not a table. |
| Choice | 3 | The dashboard a person chose, in the session and, when remembered, in their preferences; and the sections they folded. | `local_multidash_current`, `local_multidash_remember`, `local_multidash_collapsed` | They are user preferences of Moodle. |
| Exchange file | 4 | A JSON file that carries dashboards, their blocks and their audience between sites. | `format`, `version`, `dashboards` | It is not stored. |
| Settings | 4 | Whether the dashboards replace the standard one, whether choices are remembered and whether sections fold. | `replacedashboard`, `remembercurrent`, `collapsiblesections` | They are plugin settings of Moodle. |

## Business rules

| ID | Rule | Entities | Source |
| --- | --- | --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards: those of the site first, in the order of the list, then their own. | Dashboard, Audience rule | `resolver::available` |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. | Dashboard, Choice | `resolver::current` |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. | Audience rule, Audience type | `audience_type::match_sql`, `resolver::available` |
| RN-004 | A layout has from 1 to 12 sections; a section has from 1 to 4 columns on a grid of 12, each at least 2 wide. Widths that break this are split evenly among the same number of columns. | Layout, Section | `section::from_data`, `layout::from_data` |
| RN-005 | A change of layout never deletes a block: the blocks of a column that is gone go to the last column left of its section; those of a section that is gone go to the first column of the section above, or of the first section. | Layout, Block | `layout::relocations`, `block_pages::relocate` |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. | Dashboard | `access::can_edit`, `manager::delete`, `manager::duplicate` |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. | Dashboard | `access::can_edit`, `access::can_delete` |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. | Dashboard | `manager::duplicate` |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the remembered choices that point to it. | Dashboard, Block, Audience rule, Choice | `manager::delete` |
| RN-010 | An import file holds from 1 to 50 dashboards, up to 4 MB and 100 blocks per dashboard, and a format version that is not newer than the plugin. Nothing is created before the review. | Exchange file | `importer::__construct`, `importer::import` |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. | Exchange file, Audience rule | `audience_type::find_target`, `importer::import` |
| RN-012 | When Moodle deletes a role, a cohort or a user, the rules that name it are deleted; a deleted user also loses their personal dashboards. | Audience rule, Dashboard | `observer` |
| RN-013 | A kind of audience has a unique name of lowercase letters, digits and underscores, at most 40 characters; a kind with an invalid or taken name is left out. | Audience type | `audience_types::add` |
| RN-014 | A colour is one of the six named colours or a custom property of the theme, written `var:--name`, both following the theme, or a custom colour, written `#rrggbb`, which stays the same. | Design | `style::clean`, `style::colour` |
| RN-015 | While nobody can see a dashboard of the site, leaving edit mode asks who can see it first. | Dashboard, Audience rule | `view_page::actions`, `edit/index.js` |
| RN-016 | With the setting on, opening `/my/` takes a person to the dashboard they should find, unless it is **Moodle dashboard** or the request edits, resets or sets the standard dashboard. | Dashboard, Choice | `hook_callbacks::after_config` |

## Lifecycles

State diagrams live in [entity-states](./entity-states/entity-states.svg).
