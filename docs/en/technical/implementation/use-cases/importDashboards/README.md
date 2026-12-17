---
id: UC-010
name: importDashboards
title: Import dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Import dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importDashboards/README.md) | [Analysis](../../../analysis/use-cases/importDashboards/README.md) | [Design](../../../design/use-cases/importDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/importDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/importDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `importer` | class | `classes/exchange/importer.php` | yes |
| `import_form` | dynamic form | `classes/form/import_form.php` | yes |
| `import_dashboards` | web service | `classes/external/import_dashboards.php` | yes |
| Import dialog | AMD | `amd/src/local/list/importer.js` | yes |
| Templates | Mustache | `templates/list/import_*.mustache` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Round trip | main flow | `tests/exchange/exchange_test.php` |
| Missing parts are replaced or left out | RN-011 | `tests/exchange/exchange_test.php` |
| A replacement must be a choice | A2 | `tests/exchange/exchange_test.php` |
| Only chosen dashboards are created | main flow | `tests/exchange/exchange_test.php` |
| Refused files | A1, RN-010 | `tests/exchange/exchange_test.php` |
| The administrator imports dashboards from a file in steps | main flow | `tests/behat/dashboards.feature` |
