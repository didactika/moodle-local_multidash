---
id: UC-016
name: duplicateDashboard
title: Duplicate a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicate a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/duplicateDashboard/README.md) | [Analysis](../../../analysis/use-cases/duplicateDashboard/README.md) | [Design](../../../design/use-cases/duplicateDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/duplicateDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/duplicateDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `duplicate_dashboard::execute` | web service | `classes/external/duplicate_dashboard.php:52` | yes |
| `manager::duplicate` | method | `classes/dashboard/manager.php:178` | yes |
| `block_pages::copy` | method | `classes/dashboard/block_pages.php:40` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` | yes |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Duplicating copies the design, the layout and the blocks | main flow | `tests/manager_test.php:158` | passing |
| A manager changes the list of the site | main flow | `tests/external/dashboards_test.php:53` | passing |
| A person changes only their own | RN-007 | `tests/external/dashboards_test.php:83` | passing |
| The standard dashboard is protected | RN-006 | `tests/manager_test.php:120` | passing |
| A change that fails is said and the list stays as it was | A1 | `js/esm/tests/Dashboards.test.tsx:194` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:238` | passing |
