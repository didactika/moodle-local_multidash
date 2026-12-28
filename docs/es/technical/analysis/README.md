---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Análisis

## Clases de análisis

Cada caso de uso tiene una vista. Cada concepto principal tiene un control, que es el único que lo cambia. Una vista habla con controles, nunca con los conceptos.

![Clases de análisis](./class-diagram.svg)

### Paneles

![Clases de análisis de Paneles](./class-diagram-dashboards.svg)

### Administración

![Clases de análisis de Administración](./class-diagram-administration.svg)

### Disposición

![Clases de análisis de Disposición](./class-diagram-layout.svg)

### Audiencia

![Clases de análisis de Audiencia](./class-diagram-audience.svg)

### Intercambio

![Clases de análisis de Intercambio](./class-diagram-exchange.svg)

## Realizaciones de casos de uso

| ID | Caso de uso | Colaboración |
| --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | [colaboración](./use-cases/openDashboard/collaboration.svg) |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | [colaboración](./use-cases/switchDashboard/collaboration.svg) |
| UC-004 | [Ordenar los paneles](./use-cases/orderDashboards/README.md) | [colaboración](./use-cases/orderDashboards/collaboration.svg) |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | [colaboración](./use-cases/arrangeSections/collaboration.svg) |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | [colaboración](./use-cases/designDashboard/collaboration.svg) |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | [colaboración](./use-cases/chooseAudience/collaboration.svg) |
| UC-008 | [Hacer una copia personal de un panel](./use-cases/makeOwnDashboard/README.md) | [colaboración](./use-cases/makeOwnDashboard/collaboration.svg) |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | [colaboración](./use-cases/exportDashboards/collaboration.svg) |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | [colaboración](./use-cases/importDashboards/collaboration.svg) |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | [colaboración](./use-cases/reviewAllDashboards/collaboration.svg) |
| UC-012 | [Olvidar los roles, cohortes y personas eliminados](./use-cases/forgetDeletedTargets/README.md) | [colaboración](./use-cases/forgetDeletedTargets/collaboration.svg) |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | [colaboración](./use-cases/addAudienceTypes/collaboration.svg) |
| UC-014 | [Crear un panel](./use-cases/createDashboard/README.md) | [colaboración](./use-cases/createDashboard/collaboration.svg) |
| UC-015 | [Cambiar el nombre y la descripción](./use-cases/editDashboardDetails/README.md) | [colaboración](./use-cases/editDashboardDetails/collaboration.svg) |
| UC-016 | [Duplicar un panel](./use-cases/duplicateDashboard/README.md) | [colaboración](./use-cases/duplicateDashboard/collaboration.svg) |
| UC-017 | [Eliminar un panel](./use-cases/deleteDashboard/README.md) | [colaboración](./use-cases/deleteDashboard/collaboration.svg) |
| UC-018 | [Activar o desactivar un panel](./use-cases/changeDashboardStatus/README.md) | [colaboración](./use-cases/changeDashboardStatus/collaboration.svg) |
| UC-019 | [Abrir los paneles del sitio](./use-cases/openSiteDashboards/README.md) | [colaboración](./use-cases/openSiteDashboards/collaboration.svg) |
| UC-020 | [Abrir mis paneles](./use-cases/openOwnDashboards/README.md) | [colaboración](./use-cases/openOwnDashboards/collaboration.svg) |
| UC-021 | [Recordar mi elección](./use-cases/rememberChoice/README.md) | [colaboración](./use-cases/rememberChoice/collaboration.svg) |
| UC-022 | [Plegar una sección](./use-cases/foldSection/README.md) | [colaboración](./use-cases/foldSection/collaboration.svg) |
| UC-023 | [Previsualizar un panel](./use-cases/previewDashboard/README.md) | [colaboración](./use-cases/previewDashboard/collaboration.svg) |
