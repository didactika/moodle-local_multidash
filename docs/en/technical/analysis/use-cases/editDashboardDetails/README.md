---
id: UC-015
name: editDashboardDetails
title: Change the name and the description
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Change the name and the description — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDashboardDetails/README.md) | **Analysis** | [Design](../../../design/use-cases/editDashboardDetails/README.md) | [Implementation](../../../implementation/use-cases/editDashboardDetails/README.md) | [Tests](../../../implementation/use-cases/editDashboardDetails/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/editDashboardDetails/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| EditDashboardDetailsView | boundary | The dialog on the dashboard. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view asks for the name; `updateDetails` is not sent. |
| A2 | The view closes without sending anything. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The status and the audience are not here: they are changed in the list (UC-018) and in their own dialog (UC-007).
