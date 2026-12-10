---
id: UC-005
name: arrangeSections
title: Arrange sections and columns
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Arrange sections and columns — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangeSections/README.md) | [Analysis](../../../analysis/use-cases/arrangeSections/README.md) | [Design](../../../design/use-cases/arrangeSections/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/arrangeSections/README.md#tests) |

Design: [README](../../../design/use-cases/arrangeSections/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `save_sections` | web service | `classes/external/save_sections.php` | yes |
| `layout`, `section` | classes | `classes/dashboard/layout.php`, `classes/dashboard/section.php` | yes |
| `block_pages::relocate` | method | `classes/dashboard/block_pages.php` | yes |
| `edit_tools` | renderable | `classes/output/edit_tools.php` | yes |
| Edit mode | AMD | `amd/src/edit/index.js`, `amd/src/edit/sections.js` | yes |
| Templates | Mustache | `templates/edit/*.mustache` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Defaults, cleaning, regions, relocations, label | RN-004, RN-005 | `tests/dashboard/layout_test.php` |
| Set sections moves blocks | main flow, RN-005 | `tests/manager_test.php` |
| The sections are split and added on the dashboard without leaving it | main flow | `tests/behat/dashboards.feature` |
