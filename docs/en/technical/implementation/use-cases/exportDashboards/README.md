---
id: UC-009
name: exportDashboards
title: Export dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Export dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportDashboards/README.md) | [Analysis](../../../analysis/use-cases/exportDashboards/README.md) | [Design](../../../design/use-cases/exportDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/exportDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/exportDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `export.php` | page | `export.php:83` | yes |
| `access::can_export` | method | `classes/access.php:202` | yes |
| `assignment_store::with_people` | method | `classes/audience/assignment_store.php:108` | yes |
| `assignment_store::site_has_people` | method | `classes/audience/assignment_store.php:127` | yes |
| `exporter::export` | method | `classes/exchange/exporter.php:49` | yes |
| `exporter::filename` | method | `classes/exchange/exporter.php:90` | yes |
| `audience_type::export_target` | method | `classes/audience/type/audience_type.php:112` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Exported dashboards are imported the same | main flow | `tests/exchange/exchange_test.php:86` | passing |
| Only people given by name count as data of people | RN-021 | `tests/exchange/personal_data_test.php:35` | passing |
| Exporting a dashboard given to someone by name asks first | A4 | `tests/behat/dashboards.feature:147` | passing |
| The list asks before downloading a file with data of people | A4 | `js/esm/tests/Dashboards.test.tsx:212` | passing |
| The standard dashboard is protected | RN-006 | `tests/manager_test.php:120` | passing |
| No automated test | A1, A2, A3 |  | not run |
