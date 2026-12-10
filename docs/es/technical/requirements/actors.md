---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actores

| Actor | Tipo | Objetivo | Casos de uso relacionados |
| --- | --- | --- | --- |
| Usuario | Primario | Toda persona con sesión iniciada que tiene `local/multidash:view`: usa los paneles que se le asignan, cambia entre ellos con `local/multidash:switch` y se hace los suyos con `local/multidash:manageown`. | [UC-001](./use-cases/openDashboard/README.md), [UC-002](./use-cases/switchDashboard/README.md), [UC-008](./use-cases/makeOwnDashboard/README.md) |
| Administrador | Primario | Prepara los paneles del sitio y decide quién los ve. Tiene `local/multidash:managesite`, y `assign` e `import` para esas tareas. | [UC-003](./use-cases/manageDashboards/README.md), [UC-004](./use-cases/orderDashboards/README.md), [UC-007](./use-cases/chooseAudience/README.md), [UC-010](./use-cases/importDashboards/README.md) |
| Editor | Primario | Quien puede cambiar un panel: un administrador, si es un panel del sitio; su dueño, si es un panel personal. Generaliza Usuario y Administrador. | [UC-005](./use-cases/arrangeSections/README.md), [UC-006](./use-cases/designDashboard/README.md), [UC-009](./use-cases/exportDashboards/README.md) |
| Auditor | Secundario | Revisa todos los paneles, incluidos los personales. Tiene `local/multidash:viewothers`, y `local/multidash:managesite` para eliminar los que no deberían estar. | [UC-011](./use-cases/reviewAllDashboards/README.md) |
| Sistema | Secundario | Los ganchos y los eventos de Moodle a los que responde el plugin. | [UC-012](./use-cases/forgetDeletedTargets/README.md), [UC-001](./use-cases/openDashboard/README.md) |
| Integración | Secundario | Otro plugin que añade tipos de audiencia, o un sistema fuera de Moodle que llama a los servicios web con el token de un usuario. | [UC-013](./use-cases/addAudienceTypes/README.md) |
