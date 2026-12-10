---
id: UC-004
name: orderDashboards
title: Order, enable and disable the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order, enable and disable the dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/orderDashboards/README.md) | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/orderDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| List of dashboards | boundary | Rows with a handle and a menu of actions. |
| List services | control | Call the web services and draw the answer. |
| Dashboard manager | control | Moves and enables dashboards. |
| Dashboard | entity | Its order and its status. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Each write answers with the list as it is after the change, so the page never asks twice.
