---
id: REQ
status: draft
origin: requirements
sourceOfTruth: model
---

# Requirements

## Index

- [Actors](./actors.md)
- [Requirements catalogue](./requirements.md)

## Use cases

<!-- rup-flow:use-cases:start -->

| ID | Use case | Actor | Package | Requirement | Analysis | Design | Implementation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | User | Dashboards | RF-001 | [card](../analysis/use-cases/openDashboard/README.md) | [card](../design/use-cases/openDashboard/README.md) | [card](../implementation/use-cases/openDashboard/README.md) | draft |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | User | Dashboards | RF-002 | [card](../analysis/use-cases/switchDashboard/README.md) | [card](../design/use-cases/switchDashboard/README.md) | [card](../implementation/use-cases/switchDashboard/README.md) | draft |
| UC-003 | [Create, change and delete a dashboard of the site](./use-cases/manageDashboards/README.md) | Administrator | Administration | RF-003 | [card](../analysis/use-cases/manageDashboards/README.md) | [card](../design/use-cases/manageDashboards/README.md) | [card](../implementation/use-cases/manageDashboards/README.md) | draft |
| UC-004 | [Order, enable and disable the dashboards](./use-cases/orderDashboards/README.md) | Administrator | Administration | RF-004 | [card](../analysis/use-cases/orderDashboards/README.md) | [card](../design/use-cases/orderDashboards/README.md) | [card](../implementation/use-cases/orderDashboards/README.md) | draft |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | Editor | Layout | RF-005 | [card](../analysis/use-cases/arrangeSections/README.md) | [card](../design/use-cases/arrangeSections/README.md) | [card](../implementation/use-cases/arrangeSections/README.md) | draft |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | Editor | Layout | RF-006 | [card](../analysis/use-cases/designDashboard/README.md) | [card](../design/use-cases/designDashboard/README.md) | [card](../implementation/use-cases/designDashboard/README.md) | draft |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | Administrator | Audience | RF-007 | [card](../analysis/use-cases/chooseAudience/README.md) | [card](../design/use-cases/chooseAudience/README.md) | [card](../implementation/use-cases/chooseAudience/README.md) | draft |
| UC-008 | [Make a dashboard of one's own](./use-cases/makeOwnDashboard/README.md) | User | Dashboards | RF-008 | [card](../analysis/use-cases/makeOwnDashboard/README.md) | [card](../design/use-cases/makeOwnDashboard/README.md) | [card](../implementation/use-cases/makeOwnDashboard/README.md) | draft |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | Editor | Exchange | RF-009 | [card](../analysis/use-cases/exportDashboards/README.md) | [card](../design/use-cases/exportDashboards/README.md) | [card](../implementation/use-cases/exportDashboards/README.md) | draft |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | Administrator | Exchange | RF-010 | [card](../analysis/use-cases/importDashboards/README.md) | [card](../design/use-cases/importDashboards/README.md) | [card](../implementation/use-cases/importDashboards/README.md) | draft |
| UC-011 | [Review every dashboard](./use-cases/reviewAllDashboards/README.md) | Auditor | Administration | RF-011 | [card](../analysis/use-cases/reviewAllDashboards/README.md) | [card](../design/use-cases/reviewAllDashboards/README.md) | [card](../implementation/use-cases/reviewAllDashboards/README.md) | draft |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | System | Audience | RF-012 | [card](../analysis/use-cases/forgetDeletedTargets/README.md) | [card](../design/use-cases/forgetDeletedTargets/README.md) | [card](../implementation/use-cases/forgetDeletedTargets/README.md) | draft |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | Integration | Audience | RF-013 | [card](../analysis/use-cases/addAudienceTypes/README.md) | [card](../design/use-cases/addAudienceTypes/README.md) | [card](../implementation/use-cases/addAudienceTypes/README.md) | draft |

### Use-case diagram

![Use cases](./use-case-overview.svg)

### By actor

#### Administrator

![Administrator](./use-cases-administrator.svg)

#### Auditor

![Auditor](./use-cases-auditor.svg)

#### Editor

![Editor](./use-cases-editor.svg)

#### Integration

![Integration](./use-cases-integration.svg)

#### System

![System](./use-cases-system.svg)

#### User

![User](./use-cases-user.svg)

<!-- rup-flow:use-cases:end -->

The index and its diagrams are generated from the use-case cards by the `index` command. Edit the cards (front matter: `actor`, `package`, `includes`, `extends`), not this block.

## Conventions

- `specification.puml` is the behavioural source of truth of a use case: a statechart with the Actor/System conversation.
- `wireframes.puml` is the interface prototype, even when it holds a single screen.
- Each use-case folder holds `README.md`, `specification.puml` and `wireframes.puml`.
