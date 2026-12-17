---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements catalogue

## Functional

| ID | Requirement | Priority | Origin | Use cases |
| --- | --- | --- | --- | --- |
| RF-001 | Each person finds, when opening Dashboard, the dashboard meant for them, drawn with its sections, columns, blocks and design. | Must | `classes/hook_callbacks.php`, `classes/audience/resolver.php` | UC-001 |
| RF-002 | A person who can see several dashboards changes between them, and the choice can be kept for the next sessions. | Must | `classes/audience/resolver.php`, `classes/preferences.php`, `classes/external/set_remember.php` | UC-002 |
| RF-003 | An administrator creates, renames, duplicates and deletes the dashboards of the site; a new one starts with the blocks of the default Dashboard. | Must | `classes/dashboard/manager.php` | UC-003 |
| RF-004 | An administrator orders, enables and disables the dashboards of the site; the order decides which one is found first. | Must | `classes/external/move_dashboard.php`, `classes/external/set_enabled.php` | UC-004 |
| RF-005 | A dashboard is laid out in up to 12 sections of 1 to 4 columns whose widths are chosen or dragged; blocks follow the layout. | Must | `classes/dashboard/layout.php`, `amd/src/edit.js`, `amd/src/local/edit/` | UC-005 |
| RF-006 | A dashboard has a design: title, description, page width, block drawer, frame of the blocks, space and a colour of the theme. | Should | `classes/external/save_design.php` | UC-006 |
| RF-007 | A dashboard of the site is given to everyone, to roles, to cohorts or to people. | Must | `classes/form/audience_form.php` | UC-007 |
| RF-008 | A person allowed to copies a dashboard or starts a new one that only they see, and manages them in My dashboards. | Should | `copy.php`, `mine.php` | UC-008 |
| RF-009 | Dashboards are exported to a JSON file with their blocks, design and audience. | Should | `classes/exchange/exporter.php` | UC-009 |
| RF-010 | Dashboards are imported from a file after a review of what the site lacks. | Should | `classes/exchange/importer.php` | UC-010 |
| RF-011 | Whoever is allowed sees, previews and deletes every dashboard, personal ones included. | Should | `report.php` | UC-011 |
| RF-012 | Deleting a role, a cohort or a user in Moodle removes what pointed to it. | Must | `classes/observer.php` | UC-012 |
| RF-013 | Other plugins add kinds of audience through a hook. | Could | `classes/hook/audience_types.php` | UC-013 |
| RF-014 | The dashboards can be the start page of the site. | Could | `classes/hook_callbacks.php` | UC-001 |
| RF-015 | Sections can be folded by each person, as the site allows. | Could | `amd/src/fold.js`, `classes/preferences.php` | UC-001 |
| RF-016 | Every action of the lists and of edit mode is a web service function. | Should | `db/services.php` | UC-004, UC-005, UC-006, UC-010, UC-011 |

## Non-functional

| ID | Quality attribute | Requirement | Measure | Priority |
| --- | --- | --- | --- | --- |
| RNF-001 | Compatibility | The plugin works on Moodle 4.5 to 5.2 (line `MOODLE_405_STABLE`) and on 5.3 (`main`). | CI on both ends of each line | Must |
| RNF-002 | Performance | The dashboards of a person are read in one query, whatever the number of kinds of audience. | One query in `resolver::available` | Must |
| RNF-003 | Accessibility | Everything dragged can also be done with the keyboard: sections, rows and column lines move with the arrow keys. | Behat with keys | Must |
| RNF-004 | Privacy | The plugin declares, exports and deletes the personal data it keeps. | Privacy provider tests | Must |
| RNF-005 | Theming | Colours come only from the theme, and the plugin never changes the markup of Moodle. | Review | Must |
| RNF-006 | Localisation | Every text is a language string, in English, Spanish, Portuguese, Italian and French. | Language packs | Should |
