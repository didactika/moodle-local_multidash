---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actors

| Actor | Type | Goal | Related use cases |
| --- | --- | --- | --- |
| User | Primary | Any logged-in person with `local/multidash:view`: uses the dashboards given, changes between them with `local/multidash:switch`, and makes their own with `local/multidash:manageown`. | [UC-001](./use-cases/openDashboard/README.md), [UC-002](./use-cases/switchDashboard/README.md), [UC-008](./use-cases/makeOwnDashboard/README.md) |
| Administrator | Primary | Prepares the dashboards of the site and decides who sees them. Holds `local/multidash:managesite`, and `assign` and `import` for those tasks. | [UC-003](./use-cases/manageDashboards/README.md), [UC-004](./use-cases/orderDashboards/README.md), [UC-007](./use-cases/chooseAudience/README.md), [UC-010](./use-cases/importDashboards/README.md) |
| Editor | Primary | Whoever may change a dashboard: an administrator for a dashboard of the site, the owner for a personal one. It generalises User and Administrator. | [UC-005](./use-cases/arrangeSections/README.md), [UC-006](./use-cases/designDashboard/README.md), [UC-009](./use-cases/exportDashboards/README.md) |
| Auditor | Secondary | Reviews every dashboard, personal ones included. Holds `local/multidash:viewothers`, and `local/multidash:managesite` to delete the ones that should not be there. | [UC-011](./use-cases/reviewAllDashboards/README.md) |
| System | Secondary | The hooks and the events of Moodle that the plugin answers. | [UC-012](./use-cases/forgetDeletedTargets/README.md), [UC-001](./use-cases/openDashboard/README.md) |
| Integration | Secondary | Another plugin that adds kinds of audience, or a system outside Moodle that calls the web services with the token of a user. | [UC-013](./use-cases/addAudienceTypes/README.md) |
