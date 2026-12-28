---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actors

| Actor | Type | Goal | Related use cases |
| --- | --- | --- | --- |
| User | Primary | Any logged-in person with `local/multidash:view`. Uses the dashboards given, changes between them with `local/multidash:switch` and makes their own with `local/multidash:manageown`. | [UC-001](./use-cases/openDashboard/README.md), [UC-002](./use-cases/switchDashboard/README.md), [UC-008](./use-cases/makeOwnDashboard/README.md), [UC-020](./use-cases/openOwnDashboards/README.md), [UC-021](./use-cases/rememberChoice/README.md), [UC-022](./use-cases/foldSection/README.md) |
| Administrator | Primary | Prepares the dashboards of the site and decides who sees them. Has `local/multidash:managesite`, and `local/multidash:assign` for the audience. | [UC-007](./use-cases/chooseAudience/README.md), [UC-018](./use-cases/changeDashboardStatus/README.md), [UC-019](./use-cases/openSiteDashboards/README.md) |
| Editor | Primary | Whoever may change a dashboard: an administrator, for one of the site; its owner, for a personal one. It is the part that User and Administrator have in common. | [UC-004](./use-cases/orderDashboards/README.md), [UC-005](./use-cases/arrangeSections/README.md), [UC-006](./use-cases/designDashboard/README.md), [UC-009](./use-cases/exportDashboards/README.md), [UC-010](./use-cases/importDashboards/README.md), [UC-014](./use-cases/createDashboard/README.md), [UC-015](./use-cases/editDashboardDetails/README.md), [UC-016](./use-cases/duplicateDashboard/README.md), [UC-017](./use-cases/deleteDashboard/README.md) |
| Auditor | Secondary | Reviews every dashboard, personal ones included. Has `local/multidash:viewothers`, and `local/multidash:managesite` as well to delete those that should not be there. | [UC-011](./use-cases/reviewAllDashboards/README.md), [UC-017](./use-cases/deleteDashboard/README.md), [UC-023](./use-cases/previewDashboard/README.md) |
| System | System | Moodle itself, when it announces that something was deleted. | [UC-012](./use-cases/forgetDeletedTargets/README.md) |
| Integration | System | Another plugin that adds kinds of audience. | [UC-013](./use-cases/addAudienceTypes/README.md) |

What each capability allows is in [Permissions](page:reference/permissions).
