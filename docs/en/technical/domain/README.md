---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Domain model

## Purpose

Moodle gives everyone the same Dashboard. Multiple dashboards lets a site prepare several dashboards of blocks, each laid out in sections and columns and with its own design, give each one to the people it is for, and let people change between them or make their own. This model names the concepts behind that; the words are in the [glossary](./glossary.md).

## Hierarchy of entities

The vertical position of an entity expresses its importance to the project objective. It is not UML inheritance or composition.

| Level | Meaning | Entities | Why they are here |
| --- | --- | --- | --- |
| 1 | Core: the project cannot exist without them | Dashboard | The plugin exists to keep several dashboards. |
| 2 | Structural: depend directly on the core | Layout, AudienceRule, Block | A dashboard is laid out, given to people and filled with blocks. |
| 3 | Detail: qualify or specialise level 2 | Section, Design, AudienceType, Choice | They split the layout, style the page, say whom a rule matches and keep what each person chose. |
| 4 | Support: catalogues, audit, configuration | ExchangeFile, Settings | They carry dashboards between sites and set what the site allows. |

## Diagrams

![Domain model](./domain-model.svg)

![Simplified domain model](./domain-model-simple.svg)

## Entity dictionary

| Entity | Level | Definition | Key attributes | Omitted attributes and why |
| --- | --- | --- | --- | --- |
| Dashboard | 1 | A page of blocks with a name, a description, a status and an order. It is of the site (no owner), personal (an owner) or **Moodle dashboard**, the standard one. | `name`, `description`, `descriptionformat`, `ownerid`, `standard`, `enabled`, `sortorder` | Dates and last editor: in the [data model](../design/data-model/data-model.svg). |
| Layout | 2 | The sections of a dashboard, its page width and whether it keeps the block drawer. | `width`, `drawer` | None; it is kept with the dashboard. |
| AudienceRule | 2 | One kind of audience and one target (a role, a cohort, a person, or none for everyone) that may see a dashboard of the site. | `targettype`, `targetid` | Date of creation: only for the record. |
| Block | 2 | A block of Moodle placed in a column or in the block drawer of a dashboard. | `region`, `weight` | Its settings: they belong to each kind of block. |
| Section | 3 | A row of a dashboard split into 1 to 4 columns on a grid of 12. | `id`, `widths`, `keepgaps` | None. |
| Design | 3 | Whether the title and the description are shown, the frame of the blocks, the space between them and the colour. | `showtitle`, `showdescription`, `surface`, `density`, `accent` | None; it is kept with the dashboard. |
| AudienceType | 3 | A kind of audience: everyone, role, cohort, person, or one added by another plugin. It says who matches and how a target travels to another site. | `name` | Label and description: texts of the interface. |
| Choice | 3 | What a person chose: the dashboard in use, whether it is kept for the next time, and the sections they folded. | `current`, `remember`, `collapsed` | None. |
| ExchangeFile | 4 | The file that carries dashboards, their blocks and their audience between sites. | `format`, `version`, `dashboards` | Its full content: in [the file format](page:reference/file-format). |
| Settings | 4 | Whether the dashboards open in place of the standard one, whether choices are kept and whether sections can be folded. | `replacedashboard`, `remembercurrent`, `collapsiblesections` | None. |

## Business rules

| ID | Rule | Entities | Source |
| --- | --- | --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards while they may manage them: those of the site first, in the order of the list, then their own. | Dashboard, AudienceRule | `classes/audience/resolver.php:56` |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. | Dashboard, Choice | `classes/audience/resolver.php:125` |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. | AudienceRule, AudienceType | `classes/audience/type/role.php:97`, `classes/audience/resolver.php:56` |
| RN-004 | A layout has from 1 to 12 sections; a section has from 1 to 4 columns on a grid of 12, each at least 2 wide. Widths that break this are split evenly among the same number of columns. | Layout, Section | `classes/dashboard/section.php:118`, `classes/dashboard/layout.php:32` |
| RN-005 | A change of layout never deletes a block: the blocks of a column that is gone go to the last column left of its section; those of a section that is gone go to the first column of the section above, or of the first section. | Layout, Block | `classes/dashboard/layout.php:209`, `classes/dashboard/block_pages.php:212` |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. | Dashboard | `classes/access.php:223`, `classes/dashboard/manager.php:211`, `classes/dashboard/manager.php:178` |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. | Dashboard | `classes/access.php:223`, `classes/access.php:118` |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. | Dashboard | `classes/dashboard/manager.php:178` |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the choices that point to it. | Dashboard, Block, AudienceRule, Choice | `classes/dashboard/manager.php:211` |
| RN-010 | An import file holds from 1 to 50 dashboards, up to 4 MB, and a format version that is not newer than the plugin; the first 100 blocks of each dashboard are read. Nothing is created before the review. A value of the file that has a wrong type takes its default. | ExchangeFile | `classes/exchange/importer.php:46`, `classes/exchange/importer.php:49`, `classes/exchange/importer.php:52`, `classes/exchange/importer.php:383` |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. A target that is found is shown with the name it has on this site. | ExchangeFile, AudienceRule | `classes/audience/type/role.php:121`, `classes/audience/type/cohort.php:131`, `classes/audience/type/user.php:126`, `classes/exchange/importer.php:186` |
| RN-012 | When Moodle deletes a role, a cohort or a user, the rules that name it are deleted; a deleted user also loses their personal dashboards. | AudienceRule, Dashboard | `classes/observer.php:54` |
| RN-013 | A kind of audience has a unique name of lowercase letters, digits and underscores, at most 40 characters; a kind with an invalid or taken name is left out. | AudienceType | `classes/hook/audience_types.php:40` |
| RN-014 | A colour is one of the six named colours or a custom property of the theme, written `var:--name`, both following the theme, or a custom colour, written `#rrggbb`, which stays the same. | Design | `classes/dashboard/style.php:50`, `classes/dashboard/style.php:79` |
| RN-015 | While nobody can see a dashboard of the site, leaving edit mode asks who can see it first. | Dashboard, AudienceRule | `classes/output/view_page.php:331` |
| RN-016 | With the setting on, opening `/my/` takes a person to the dashboard they should find, unless it is **Moodle dashboard** or the request edits, resets or sets the standard dashboard. | Dashboard, Choice | `classes/hook_callbacks.php:43` |
| RN-017 | A personal dashboard is always enabled: only the dashboards of the site are enabled and disabled. | Dashboard | `classes/access.php:255`, `classes/external/set_enabled.php:54` |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. | Dashboard | `classes/dashboard/manager.php:249`, `classes/event/dashboard_event.php:31` |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. | Dashboard, ExchangeFile | `classes/dashboard/store.php:333`, `classes/dashboard/manager.php:178`, `classes/exchange/importer.php:393` |
| RN-020 | Whoever deletes the personal dashboard of someone else may tell its owner. Nobody is told about a dashboard of the site or of one's own, nor is a deleted or suspended account. | Dashboard | `classes/dashboard/deletion_notice.php:36` |
| RN-021 | A file that holds the usernames and full names of people is downloaded only after asking. | ExchangeFile, AudienceRule | `export.php:62`, `classes/audience/assignment_store.php:108` |

## Lifecycles

![Lifecycle of a dashboard](./entity-states/entity-states.svg)
