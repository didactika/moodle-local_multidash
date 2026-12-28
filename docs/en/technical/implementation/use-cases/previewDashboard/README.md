---
id: UC-023
name: previewDashboard
title: Preview a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Preview a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/previewDashboard/README.md) | [Analysis](../../../analysis/use-cases/previewDashboard/README.md) | [Design](../../../design/use-cases/previewDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/previewDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/previewDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `view.php` | page | `view.php:162` | yes |
| `access::can_preview` | method | `classes/access.php:106` | yes |
| `view_page::set_up_blocks` | method | `classes/output/view_page.php:100` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The blocks of a previewed dashboard cannot be changed | RN-007 | `tests/output/view_page_test.php:123` | passing |
| No automated test | A1 |  | not run |
