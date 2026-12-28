---
id: UC-004
name: orderDashboards
title: Order the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order the dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | [Design](../../../design/use-cases/orderDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/orderDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `move_dashboard::execute` | web service | `classes/external/move_dashboard.php:54` | yes |
| `manager::move` | method | `classes/dashboard/manager.php:166` | yes |
| `store::move` | method | `classes/dashboard/store.php:292` | yes |
| `access::require_order` | method | `classes/access.php:282` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:183` | yes |
| `startDrag` | function | `js/esm/src/engine/dragsort.ts:58` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator orders, disables and deletes dashboards from the list | main flow, A1 | `tests/behat/dashboards.feature:58` | passing |
| Moving changes the order | main flow | `tests/manager_test.php:218` | passing |
| A person changes only their own | RN-007 | `tests/external/dashboards_test.php:83` | passing |
| A person cannot change the dashboards of others | RN-007 | `tests/external/dashboards_test.php:106` | passing |
| A change that fails is said and the list stays as it was | A3 | `js/esm/tests/Dashboards.test.tsx:194` | passing |
| No automated test | A2 |  | not run |
