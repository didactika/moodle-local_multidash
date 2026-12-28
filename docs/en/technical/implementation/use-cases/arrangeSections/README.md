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
| `save_sections::execute` | web service | `classes/external/save_sections.php:57` | yes |
| `manager::set_sections` | method | `classes/dashboard/manager.php:130` | yes |
| `layout::relocations` | method | `classes/dashboard/layout.php:209` | yes |
| `section::clean_widths` | method | `classes/dashboard/section.php:118` | yes |
| `block_pages::relocate` | method | `classes/dashboard/block_pages.php:212` | yes |
| `EditTools` (`keep`) | React component | `js/esm/src/EditTools.tsx:178` | yes |
| `SectionTools` | React component | `js/esm/src/components/edit/SectionTools.tsx:56` | yes |
| `ResizeHandle` | React component | `js/esm/src/components/edit/ResizeHandle.tsx:48` | yes |
| `engine/sections` | module | `js/esm/src/engine/sections.ts:77` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The sections are split and added on the dashboard | main flow | `tests/behat/dashboards.feature:117` | passing |
| Changing the sections moves the blocks | RN-005, A2 | `tests/manager_test.php:90` | passing |
| Widths and sections are corrected | RN-004 | `tests/dashboard/layout_test.php:50` | passing |
| Where the blocks of a region that is gone go | RN-005 | `tests/dashboard/layout_test.php:93` | passing |
| Empty columns are kept when asked | A6 | `tests/dashboard/layout_test.php:141` | passing |
| The sections are sent as the server expects them | A6 | `js/esm/tests/repository.test.ts:62` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:238` | passing |
| No automated test | A1, A3, A4, A5 |  | not run |
