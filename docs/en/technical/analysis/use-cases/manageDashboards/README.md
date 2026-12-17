---
id: UC-003
name: manageDashboards
title: Create, change and delete a dashboard of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Create, change and delete a dashboard of the site — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/manageDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/manageDashboards/README.md) | [Implementation](../../../implementation/use-cases/manageDashboards/README.md) | [Tests](../../../implementation/use-cases/manageDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/manageDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Dashboard form | boundary | Asks for the name, the description and the status. |
| List of dashboards | boundary | Shows each dashboard with its actions. |
| Dashboard manager | control | Creates, changes, duplicates and deletes dashboards, with their blocks. |
| Block pages | control | Copies, moves and deletes the blocks of a dashboard. |
| Dashboard | entity | Name, description, status, layout and design. |
| Block | entity | A block of Moodle placed on the dashboard. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The blocks of a dashboard are block instances of Moodle on the page type `my-index` with the subpage `mdash-<id>`, so the block API of Moodle edits them as usual.
