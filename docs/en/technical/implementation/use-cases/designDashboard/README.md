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
| `save_design` | web service | `classes/external/save_design.php` | yes |
| `style` | class | `classes/dashboard/style.php` | yes |
| Design panel | AMD | `amd/src/local/edit/design.js` | yes |
| Colours of the theme | AMD | `amd/src/local/edit/themecolours.js` | yes |
| Design styles | SCSS | `scss/_dashboard.scss` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Width class | main flow | `tests/output/view_page_test.php` |
| Round trip of the design in a file | RN-014 | `tests/exchange/exchange_test.php` |
| A colour is a named colour, `var:--name` or `#rrggbb`, and what the page draws | RN-014 | `tests/dashboard/style_test.php` |
| The administrator creates a dashboard, edits it and lets everyone see it | main flow | `tests/behat/dashboards.feature` |
