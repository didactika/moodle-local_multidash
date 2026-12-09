---
id: UC-008
name: makeOwnDashboard
title: Make a dashboard of one's own
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a dashboard of one's own — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/makeOwnDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| Copy page | page | `copy.php` | yes |
| My dashboards | page | `mine.php` | yes |
| `manager::duplicate` | method | `classes/dashboard/manager.php` | yes |
| `access::can_create_own` | method | `classes/access.php` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Duplicate | main flow | `tests/manager_test.php` |
| A person changes only their own | A3, RN-007 | `tests/external/dashboards_test.php` |
| A person makes their own copy of a dashboard with a text block and opens it | main flow | `tests/behat/dashboards.feature` |
