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
| Export page | page | `export.php` | yes |
| `exporter` | class | `classes/exchange/exporter.php` | yes |
| `export_target` | methods | `classes/audience/type/` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Round trip | main flow | `tests/exchange/exchange_test.php` |
| Own dashboards leave the audience out | main flow | `tests/exchange/exchange_test.php` |
