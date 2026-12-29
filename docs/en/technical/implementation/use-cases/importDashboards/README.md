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
| `import_form::process_dynamic_submission` | form | `classes/form/import_form.php:100` | yes |
| `import_dashboards::execute` | web service | `classes/external/import_dashboards.php:67` | yes |
| `importer::plan` | method | `classes/exchange/importer.php:143` | yes |
| `importer::import` | method | `classes/exchange/importer.php:215` | yes |
| `audience_type::find_target` | method | `classes/audience/type/audience_type.php:122` | yes |
| `ImportReview` | React component | `js/esm/src/components/dashboards/ImportReview.tsx:51` | yes |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator imports dashboards from a file in steps | main flow | `tests/behat/dashboards.feature:159` | passing |
| Exported dashboards are imported the same | main flow | `tests/exchange/exchange_test.php:86` | passing |
| Accepts a file of dashboards | main flow | `tests/form/import_form_test.php:77` | passing |
| Files that are refused | A1, RN-010 | `tests/exchange/exchange_test.php:351` | passing |
| Asks for the file when none was chosen | A1 | `tests/form/import_form_test.php:60` | passing |
| Says when a file is not one of dashboards | A1 | `tests/form/import_form_test.php:67` | passing |
| A replacement must be one of the choices | A2 | `tests/exchange/exchange_test.php:169` | passing |
| Personal dashboards leave the audience out | A3 | `tests/exchange/exchange_test.php:184` | passing |
| The blocks follow the rules of Add a block | A5 | `tests/exchange/exchange_test.php:213` | passing |
| Missing targets are replaced or left out | RN-011 | `tests/exchange/exchange_test.php:131` | passing |
| Only the chosen dashboards are created | main flow | `tests/exchange/exchange_test.php:248` | passing |
| The import sends what was chosen | main flow | `js/esm/tests/repository.test.ts:49` | passing |
| The format of a description is kept | RN-019 | `tests/exchange/exchange_test.php:263` | passing |
| Values of a wrong type take the default | RN-010 | `tests/exchange/exchange_test.php:282` | passing |
| Targets found have the name of this site | RN-011 | `tests/exchange/exchange_test.php:324` | passing |
| No automated test | A4 |  | not run |
