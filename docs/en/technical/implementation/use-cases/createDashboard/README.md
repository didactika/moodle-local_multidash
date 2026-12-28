---
id: UC-014
name: createDashboard
title: Create a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Create a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDashboard/README.md) | [Analysis](../../../analysis/use-cases/createDashboard/README.md) | [Design](../../../design/use-cases/createDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/createDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/createDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `edit.php` | page | `edit.php:71` | yes |
| `dashboard_form` | form | `classes/form/dashboard_form.php:41` | yes |
| `manager::create` | method | `classes/dashboard/manager.php:84` | yes |
| `store::create` | method | `classes/dashboard/store.php:208` | yes |
| `block_pages::copy_standard` | method | `classes/dashboard/block_pages.php:50` | yes |
| `block_pages::add_welcome` | method | `classes/dashboard/block_pages.php:75` | yes |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator creates a dashboard, edits it and lets everyone see it | main flow | `tests/behat/dashboards.feature:89` | passing |
| A new dashboard starts with the standard blocks | main flow | `tests/manager_test.php:54` | passing |
| A personal dashboard is always enabled | RN-017 | `tests/external/dashboards_test.php:201` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:237` | passing |
| No automated test | A1, A2, A3 |  | not run |
