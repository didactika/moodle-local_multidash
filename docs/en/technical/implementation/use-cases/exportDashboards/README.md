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
| `export.php` | page | `export.php:57` | yes |
| `access::can_export` | method | `classes/access.php:202` | yes |
| `exporter::export` | method | `classes/exchange/exporter.php:49` | yes |
| `exporter::filename` | method | `classes/exchange/exporter.php:90` | yes |
| `audience_type::export_target` | method | `classes/audience/type/audience_type.php:112` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Exported dashboards are imported the same | main flow | `tests/exchange/exchange_test.php:85` | passing |
| The standard dashboard is protected | RN-006 | `tests/manager_test.php:119` | passing |
| No automated test | A1, A2, A3 |  | not run |
