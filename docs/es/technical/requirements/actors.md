---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actores

| Actor | Tipo | Objetivo | Casos de uso relacionados |
| --- | --- | --- | --- |
| Usuario | Primario | Toda persona con sesión iniciada que tiene `local/multidash:view`. Usa los paneles que se le asignan, cambia entre ellos con `local/multidash:switch` y hace los suyos con `local/multidash:manageown`. | [UC-001](./use-cases/openDashboard/README.md), [UC-002](./use-cases/switchDashboard/README.md), [UC-008](./use-cases/makeOwnDashboard/README.md), [UC-020](./use-cases/openOwnDashboards/README.md), [UC-021](./use-cases/rememberChoice/README.md), [UC-022](./use-cases/foldSection/README.md) |
| Administrador | Primario | Prepara los paneles del sitio y decide quién los ve. Tiene `local/multidash:managesite`, y `local/multidash:assign` para la audiencia. | [UC-007](./use-cases/chooseAudience/README.md), [UC-018](./use-cases/changeDashboardStatus/README.md), [UC-019](./use-cases/openSiteDashboards/README.md) |
| Editor | Primario | Quien puede cambiar un panel: un administrador, si es del sitio; su dueño, si es personal. Es la parte que Usuario y Administrador tienen en común. | [UC-004](./use-cases/orderDashboards/README.md), [UC-005](./use-cases/arrangeSections/README.md), [UC-006](./use-cases/designDashboard/README.md), [UC-009](./use-cases/exportDashboards/README.md), [UC-010](./use-cases/importDashboards/README.md), [UC-014](./use-cases/createDashboard/README.md), [UC-015](./use-cases/editDashboardDetails/README.md), [UC-016](./use-cases/duplicateDashboard/README.md), [UC-017](./use-cases/deleteDashboard/README.md) |
| Auditor | Secundario | Revisa todos los paneles, incluidos los personales. Tiene `local/multidash:viewothers`, y además `local/multidash:managesite` para eliminar los que no deberían estar. | [UC-011](./use-cases/reviewAllDashboards/README.md), [UC-017](./use-cases/deleteDashboard/README.md), [UC-023](./use-cases/previewDashboard/README.md) |
| Sistema | Sistema | El propio Moodle, cuando anuncia que se eliminó algo. | [UC-012](./use-cases/forgetDeletedTargets/README.md) |
| Integración | Sistema | Otro plugin que añade tipos de audiencia. | [UC-013](./use-cases/addAudienceTypes/README.md) |

Lo que permite cada capacidad está en [Permisos](page:reference/permissions).
