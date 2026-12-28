---
id: UC-017
name: deleteDashboard
title: Delete a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Delete a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteDashboard/README.md) | [Analysis](../../../analysis/use-cases/deleteDashboard/README.md) | [Design](../../../design/use-cases/deleteDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/deleteDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/deleteDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `delete_dashboard::execute` | web service | `classes/external/delete_dashboard.php:55` | yes |
| `access::require_delete` | method | `classes/access.php:294` | yes |
| `manager::delete` | method | `classes/dashboard/manager.php:209` | yes |
| `block_pages::delete_all` | method | `classes/dashboard/block_pages.php:230` | yes |
| `resolver::forget` | method | `classes/audience/resolver.php:209` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` | yes |
| `dashboard_deleted` | event | `classes/event/dashboard_deleted.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator orders, disables and deletes dashboards from the list | main flow | `tests/behat/dashboards.feature:58` | passing |
| Deleting removes blocks, rules and choices | RN-009 | `tests/manager_test.php:197` | passing |
| A person cannot change the dashboards of others | RN-007 | `tests/external/dashboards_test.php:106` | passing |
| Seeing the dashboards of others does not allow deleting them | RN-007 | `tests/external/dashboards_test.php:139` | passing |
| The standard dashboard is protected | RN-006 | `tests/manager_test.php:120` | passing |
| Each change answers with the list it belongs to | main flow | `tests/external/dashboards_test.php:225` | passing |
| A change that fails is said and the list stays as it was | A2 | `js/esm/tests/Dashboards.test.tsx:194` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:238` | passing |
| No automated test | A1 |  | not run |
