---
id: UC-018
name: changeDashboardStatus
title: Enable or disable a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Enable or disable a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeDashboardStatus/README.md) | [Analysis](../../../analysis/use-cases/changeDashboardStatus/README.md) | [Design](../../../design/use-cases/changeDashboardStatus/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/changeDashboardStatus/README.md#tests) |

Design: [README](../../../design/use-cases/changeDashboardStatus/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `set_enabled::execute` | web service | `classes/external/set_enabled.php:54` | yes |
| `access::can_toggle` | method | `classes/access.php:255` | yes |
| `manager::set_enabled` | method | `classes/dashboard/manager.php:156` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator orders, disables and deletes dashboards from the list | main flow | `tests/behat/dashboards.feature:58` | passing |
| A manager changes the list of the site | main flow | `tests/external/dashboards_test.php:53` | passing |
| The standard dashboard is protected | A1 | `tests/manager_test.php:120` | passing |
| A personal dashboard is always enabled | RN-017 | `tests/external/dashboards_test.php:202` | passing |
| A change that fails is said and the list stays as it was | A2 | `js/esm/tests/Dashboards.test.tsx:194` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:238` | passing |
