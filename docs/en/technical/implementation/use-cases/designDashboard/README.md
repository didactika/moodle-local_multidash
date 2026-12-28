---
id: UC-006
name: designDashboard
title: Design a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Design a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/designDashboard/README.md) | [Analysis](../../../analysis/use-cases/designDashboard/README.md) | [Design](../../../design/use-cases/designDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/designDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/designDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `save_design::execute` | web service | `classes/external/save_design.php:69` | yes |
| `style::clean` | method | `classes/dashboard/style.php:50` | yes |
| `style::colour` | method | `classes/dashboard/style.php:79` | yes |
| `manager::update` | method | `classes/dashboard/manager.php:108` | yes |
| `keepDesign` | AMD module | `amd/src/edit.js:581` | yes |
| `local/edit/design` | AMD module | `amd/src/local/edit/design.js` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Which colours are accepted | RN-014, A1 | `tests/dashboard/style_test.php:33` | passing |
| How a colour is written on the page | RN-014 | `tests/dashboard/style_test.php:47` | passing |
| The page width of a dashboard | main flow | `tests/output/view_page_test.php:146` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:237` | passing |
| No automated test | A2, A3, A4 |  | not run |
