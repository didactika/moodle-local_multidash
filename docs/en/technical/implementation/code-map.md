---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Code map

| Path | What it holds | Use cases |
| --- | --- | --- |
| `view.php` | A dashboard, its menu, edit mode and preview. | UC-001, UC-002, UC-005, UC-006 |
| `manage.php`, `mine.php`, `report.php` | The three lists. | UC-003, UC-004, UC-008, UC-011 |
| `edit.php` | The form of a new dashboard. | UC-003, UC-008 |
| `copy.php` | Make my own copy. | UC-008 |
| `export.php` | The download of a file of dashboards. | UC-009 |
| `settings.php` | The category, the pages and the settings of the plugin. | UC-001 |
| `classes/dashboard/` | `dashboard`, `layout`, `section`, `style`, `store`, `manager`, `block_pages`. | UC-003 to UC-008 |
| `classes/audience/` | `resolver`, `audience`, `assignment_store` and the kinds in `type/`. | UC-001, UC-002, UC-007, UC-013 |
| `classes/exchange/` | `exporter` and `importer`. | UC-009, UC-010 |
| `classes/external/` | The nine web service functions and `list_result`. | UC-004 to UC-006, UC-010, UC-011 |
| `classes/form/` | `dashboard_form`, `details_form`, `audience_form`, `import_form`. | UC-003, UC-007, UC-010 |
| `classes/output/` | `view_page`, `edit_tools`, `manage_page`, `dashboard_list`, `page_text`. | UC-001, UC-004, UC-005, UC-011 |
| `classes/hook/audience_types.php` | The hook for other plugins. | UC-013 |
| `classes/hook_callbacks.php` | The answers to the hooks of Moodle. | UC-001 |
| `classes/observer.php` | The answers to the deletions of Moodle. | UC-012 |
| `classes/access.php`, `classes/preferences.php` | Who may do what, and what each person keeps. | all |
| `classes/privacy/provider.php` | The Privacy API. | UC-012 |
| `amd/src/repository.js` | Every web service call of the pages. | all |
| `amd/src/selectors.js` | The elements the scripts look for, by page. | all |
| `amd/src/list.js`, `amd/src/local/list/` | The lists and the import dialog. | UC-004, UC-010, UC-011 |
| `amd/src/edit.js`, `amd/src/local/edit/` | Edit mode: sections, columns and the design panel. | UC-005, UC-006 |
| `amd/src/fold.js`, `amd/src/switcher.js` | Folding sections and **Remember my choice** of **Change dashboard**. | UC-001, UC-002 |
| `amd/src/local/common/` | Drag and keys, menus, dialogs, tables, tooltips, texts. | all |
| `templates/` | Mustache templates of `view`, `edit` and `list`. | all |
| `db/` | `install.xml`, `access.php`, `services.php`, `hooks.php`, `events.php`. | all |
| `tests/` | PHPUnit tests and the Behat feature. | all |
