---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements catalogue

## Functional

| ID | Requirement | Priority | Origin | Confirmed by | Use cases |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Each person finds, when opening Dashboard, the dashboard meant for them, with its sections, blocks and design. | Must | `classes/hook_callbacks.php:43`, `classes/audience/resolver.php:125` | Product owner | UC-001 |
| RF-002 | A person who can see several dashboards changes between them, and decides whether the choice is kept for the next time. | Must | `classes/audience/resolver.php:145`, `classes/external/set_remember.php:53` | Product owner | UC-002, UC-021 |
| RF-003 | Whoever may change a list of dashboards creates, renames, duplicates and deletes them; a new one starts with the blocks of the standard Dashboard. Whoever deletes the personal dashboard of someone else may tell its owner. | Must | `classes/dashboard/manager.php:84`, `classes/dashboard/manager.php:178`, `classes/dashboard/manager.php:211` | Product owner | UC-014, UC-015, UC-016, UC-017 |
| RF-004 | The dashboards are ordered, and those of the site are enabled and disabled; the order decides which one is found first. | Must | `classes/external/move_dashboard.php:54`, `classes/external/set_enabled.php:54` | Product owner | UC-004, UC-018 |
| RF-005 | A dashboard is laid out in up to 12 sections of 1 to 4 columns, whose widths are chosen or dragged; the blocks follow the layout. | Must | `classes/dashboard/layout.php:32`, `classes/dashboard/section.php:34` | Product owner | UC-005 |
| RF-006 | A dashboard has a design: title, description, page width, block drawer, frame of the blocks, space between them and colour. | Should | `classes/external/save_design.php:69` | Product owner | UC-006 |
| RF-007 | A dashboard of the site is given to everyone, to roles, to cohorts or to people. | Must | `classes/form/audience_form.php:109` | Product owner | UC-007 |
| RF-008 | A person allowed to copies a dashboard or starts a new one that only they use, and manages them in **My dashboards**. | Should | `classes/dashboard/manager.php:178`, `classes/output/manage_page.php:34` | Product owner | UC-008, UC-020 |
| RF-009 | Dashboards are exported to a file with their blocks, design and audience; before downloading a file that holds data of people, the plugin says which and asks. | Should | `classes/exchange/exporter.php:49` | Product owner | UC-009 |
| RF-010 | Dashboards are imported from a file after a review of what the site lacks. | Should | `classes/exchange/importer.php:143`, `classes/exchange/importer.php:215` | Product owner | UC-010 |
| RF-011 | Whoever is allowed sees, previews and deletes every dashboard, personal ones included. | Should | `classes/access.php:106`, `classes/access.php:118` | Product owner | UC-011, UC-017, UC-023 |
| RF-012 | Deleting a role, a cohort or a person in Moodle removes what pointed to it. | Must | `classes/observer.php:30` | Product owner | UC-012 |
| RF-013 | Other plugins add kinds of audience. | Could | `classes/hook/audience_types.php:31` | Product owner | UC-013 |
| RF-014 | The dashboards can be the start page of the site. | Could | `classes/hook_callbacks.php:129` | Product owner | UC-001 |
| RF-015 | Each person folds the sections of a dashboard, when the site allows it. | Could | `classes/preferences.php:70` | Product owner | UC-022 |
| RF-016 | The actions of the lists and of the page are web service functions, which an external system may also call. | Should | `db/services.php:27` | Product owner | UC-004, UC-005, UC-006, UC-010, UC-016, UC-017, UC-018, UC-019, UC-021 |
| RF-017 | The three lists are searched, filtered and read page by page. | Should | `classes/output/dashboard_list.php:64` | Product owner | UC-011, UC-019, UC-020 |

## Non-functional

| ID | Quality attribute | Requirement | Measure | Priority |
| --- | --- | --- | --- | --- |
| RNF-001 | Compatibility | The plugin works on Moodle 4.5 to 5.2, on PostgreSQL and MariaDB. | 10 automated test jobs pass on Moodle 4.5 and 5.2, with PHP 8.1 to 8.4. | Must |
| RNF-002 | Performance | The dashboards of a person are read at once, whatever the number of kinds of audience. | 1 query, whatever the number of kinds (`classes/audience/resolver.php:56`). | Must |
| RNF-003 | Accessibility | Everything that is dragged is also moved with the arrow keys: the rows of a list, the sections and the lines between columns. The target is WCAG 2.2 AA. | 3 of 3 things that are dragged; 1, the rows, has an automated test. | Must |
| RNF-004 | Privacy | The plugin declares, exports and deletes the personal data it keeps. | 2 tables and 3 preferences declared; 4 tests of the provider pass. | Must |
| RNF-005 | Theming | A dashboard follows the theme of the site: the 6 named colours and the custom properties of the theme change with it. Only a custom colour stays the same (RN-014). | 6 named colours; 2 tests of the colours pass. | Must |
| RNF-006 | Localisation | Every text of the interface is translated to English, Spanish, Portuguese, Italian and French. | 5 languages with 292 texts each. | Should |

## Business rules

The rules are in the [domain model](../domain/README.md); each use case repeats the ones it applies.
