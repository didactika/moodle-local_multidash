---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements

## Index

- [Vision](./vision.md)
- [Actors](./actors.md)
- [Requirements catalogue](./requirements.md)

## Use cases

<!-- rup-flow:use-cases:start -->

22 use cases, 6 actors.

| ID | Use case | Actor | Package | Requirement | Analysis | Design | Implementation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | [User](./context-user.svg) | Dashboards | RF-001, RF-014 | [card](../analysis/use-cases/openDashboard/README.md) | [card](../design/use-cases/openDashboard/README.md) | [card](../implementation/use-cases/openDashboard/README.md) | draft |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | [User](./context-user.svg) | Dashboards | RF-002 | [card](../analysis/use-cases/switchDashboard/README.md) | [card](../design/use-cases/switchDashboard/README.md) | [card](../implementation/use-cases/switchDashboard/README.md) | draft |
| UC-004 | [Order the dashboards](./use-cases/orderDashboards/README.md) | [Editor](./context-editor.svg) | Administration | RF-004 | [card](../analysis/use-cases/orderDashboards/README.md) | [card](../design/use-cases/orderDashboards/README.md) | [card](../implementation/use-cases/orderDashboards/README.md) | draft |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | [Editor](./context-editor.svg) | Layout | RF-005 | [card](../analysis/use-cases/arrangeSections/README.md) | [card](../design/use-cases/arrangeSections/README.md) | [card](../implementation/use-cases/arrangeSections/README.md) | draft |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | [Editor](./context-editor.svg) | Layout | RF-006 | [card](../analysis/use-cases/designDashboard/README.md) | [card](../design/use-cases/designDashboard/README.md) | [card](../implementation/use-cases/designDashboard/README.md) | draft |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | [Administrator](./context-administrator.svg) | Audience | RF-007 | [card](../analysis/use-cases/chooseAudience/README.md) | [card](../design/use-cases/chooseAudience/README.md) | [card](../implementation/use-cases/chooseAudience/README.md) | draft |
| UC-008 | [Make a personal copy of a dashboard](./use-cases/makeOwnDashboard/README.md) | [User](./context-user.svg) | Dashboards | RF-008 | [card](../analysis/use-cases/makeOwnDashboard/README.md) | [card](../design/use-cases/makeOwnDashboard/README.md) | [card](../implementation/use-cases/makeOwnDashboard/README.md) | draft |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | [Editor](./context-editor.svg) | Exchange | RF-009 | [card](../analysis/use-cases/exportDashboards/README.md) | [card](../design/use-cases/exportDashboards/README.md) | [card](../implementation/use-cases/exportDashboards/README.md) | draft |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | [Editor](./context-editor.svg) | Exchange | RF-010 | [card](../analysis/use-cases/importDashboards/README.md) | [card](../design/use-cases/importDashboards/README.md) | [card](../implementation/use-cases/importDashboards/README.md) | draft |
| UC-011 | [Review all dashboards](./use-cases/reviewAllDashboards/README.md) | [Auditor](./context-auditor.svg) | Administration | RF-011, RF-017 | [card](../analysis/use-cases/reviewAllDashboards/README.md) | [card](../design/use-cases/reviewAllDashboards/README.md) | [card](../implementation/use-cases/reviewAllDashboards/README.md) | draft |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | [System](./context-system.svg) | Audience | RF-012 | [card](../analysis/use-cases/forgetDeletedTargets/README.md) | [card](../design/use-cases/forgetDeletedTargets/README.md) | [card](../implementation/use-cases/forgetDeletedTargets/README.md) | draft |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | [Integration](./context-integration.svg) | Audience | RF-013 | [card](../analysis/use-cases/addAudienceTypes/README.md) | [card](../design/use-cases/addAudienceTypes/README.md) | [card](../implementation/use-cases/addAudienceTypes/README.md) | draft |
| UC-014 | [Create a dashboard](./use-cases/createDashboard/README.md) | [Editor](./context-editor.svg) | Administration | RF-003 | [card](../analysis/use-cases/createDashboard/README.md) | [card](../design/use-cases/createDashboard/README.md) | [card](../implementation/use-cases/createDashboard/README.md) | draft |
| UC-015 | [Change the name and the description](./use-cases/editDashboardDetails/README.md) | [Editor](./context-editor.svg) | Administration | RF-003 | [card](../analysis/use-cases/editDashboardDetails/README.md) | [card](../design/use-cases/editDashboardDetails/README.md) | [card](../implementation/use-cases/editDashboardDetails/README.md) | draft |
| UC-016 | [Duplicate a dashboard](./use-cases/duplicateDashboard/README.md) | [Editor](./context-editor.svg) | Administration | RF-003 | [card](../analysis/use-cases/duplicateDashboard/README.md) | [card](../design/use-cases/duplicateDashboard/README.md) | [card](../implementation/use-cases/duplicateDashboard/README.md) | draft |
| UC-017 | [Delete a dashboard](./use-cases/deleteDashboard/README.md) | [Editor](./context-editor.svg), [Auditor](./context-auditor.svg) | Administration | RF-003, RF-011 | [card](../analysis/use-cases/deleteDashboard/README.md) | [card](../design/use-cases/deleteDashboard/README.md) | [card](../implementation/use-cases/deleteDashboard/README.md) | draft |
| UC-018 | [Enable or disable a dashboard](./use-cases/changeDashboardStatus/README.md) | [Administrator](./context-administrator.svg) | Administration | RF-004 | [card](../analysis/use-cases/changeDashboardStatus/README.md) | [card](../design/use-cases/changeDashboardStatus/README.md) | [card](../implementation/use-cases/changeDashboardStatus/README.md) | draft |
| UC-019 | [Open the dashboards of the site](./use-cases/openSiteDashboards/README.md) | [Administrator](./context-administrator.svg) | Administration | RF-017 | [card](../analysis/use-cases/openSiteDashboards/README.md) | [card](../design/use-cases/openSiteDashboards/README.md) | [card](../implementation/use-cases/openSiteDashboards/README.md) | draft |
| UC-020 | [Open my dashboards](./use-cases/openOwnDashboards/README.md) | [User](./context-user.svg) | Dashboards | RF-008, RF-017 | [card](../analysis/use-cases/openOwnDashboards/README.md) | [card](../design/use-cases/openOwnDashboards/README.md) | [card](../implementation/use-cases/openOwnDashboards/README.md) | draft |
| UC-021 | [Remember my choice](./use-cases/rememberChoice/README.md) | [User](./context-user.svg) | Dashboards | RF-002 | [card](../analysis/use-cases/rememberChoice/README.md) | [card](../design/use-cases/rememberChoice/README.md) | [card](../implementation/use-cases/rememberChoice/README.md) | draft |
| UC-022 | [Fold a section](./use-cases/foldSection/README.md) | [User](./context-user.svg) | Dashboards | RF-015 | [card](../analysis/use-cases/foldSection/README.md) | [card](../design/use-cases/foldSection/README.md) | [card](../implementation/use-cases/foldSection/README.md) | draft |
| UC-023 | [Preview a dashboard](./use-cases/previewDashboard/README.md) | [Auditor](./context-auditor.svg) | Administration | RF-011 | [card](../analysis/use-cases/previewDashboard/README.md) | [card](../design/use-cases/previewDashboard/README.md) | [card](../implementation/use-cases/previewDashboard/README.md) | draft |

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

### By package

#### Dashboards

![Dashboards](./use-cases-package_dashboards.svg)

#### Administration

![Administration](./use-cases-package_administration.svg)

#### Layout

![Layout](./use-cases-package_layout.svg)

#### Audience

![Audience](./use-cases-package_audience.svg)

#### Exchange

![Exchange](./use-cases-package_exchange.svg)

<!-- rup-flow:use-cases:end -->

## Conventions

- The context diagram of an actor shows the situations the actor can be in; each arrow is a use case.
- The specification of a use case is a conversation between the actor and the system: a bold line is the main flow, a dashed one an alternative and a dotted one giving up. The codes `A1`, `A2`... are those of its alternative flows.
- UC-003 is no longer used: it was divided into UC-014 to UC-017.
