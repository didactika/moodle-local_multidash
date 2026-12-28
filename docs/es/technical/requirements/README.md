---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requisitos

## Índice

- [Visión](./vision.md)
- [Actores](./actors.md)
- [Catálogo de requisitos](./requirements.md)

## Casos de uso

<!-- rup-flow:use-cases:start -->

22 casos de uso, 6 actores.

| ID | Caso de uso | Actor | Paquete | Requisito | Análisis | Diseño | Implementación | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | [Usuario](./context-user.svg) | Paneles | RF-001, RF-014 | [ficha](../analysis/use-cases/openDashboard/README.md) | [ficha](../design/use-cases/openDashboard/README.md) | [ficha](../implementation/use-cases/openDashboard/README.md) | borrador |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | [Usuario](./context-user.svg) | Paneles | RF-002 | [ficha](../analysis/use-cases/switchDashboard/README.md) | [ficha](../design/use-cases/switchDashboard/README.md) | [ficha](../implementation/use-cases/switchDashboard/README.md) | borrador |
| UC-004 | [Ordenar los paneles](./use-cases/orderDashboards/README.md) | [Editor](./context-editor.svg) | Administración | RF-004 | [ficha](../analysis/use-cases/orderDashboards/README.md) | [ficha](../design/use-cases/orderDashboards/README.md) | [ficha](../implementation/use-cases/orderDashboards/README.md) | borrador |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | [Editor](./context-editor.svg) | Disposición | RF-005 | [ficha](../analysis/use-cases/arrangeSections/README.md) | [ficha](../design/use-cases/arrangeSections/README.md) | [ficha](../implementation/use-cases/arrangeSections/README.md) | borrador |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | [Editor](./context-editor.svg) | Disposición | RF-006 | [ficha](../analysis/use-cases/designDashboard/README.md) | [ficha](../design/use-cases/designDashboard/README.md) | [ficha](../implementation/use-cases/designDashboard/README.md) | borrador |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | [Administrador](./context-administrator.svg) | Audiencia | RF-007 | [ficha](../analysis/use-cases/chooseAudience/README.md) | [ficha](../design/use-cases/chooseAudience/README.md) | [ficha](../implementation/use-cases/chooseAudience/README.md) | borrador |
| UC-008 | [Hacer una copia personal de un panel](./use-cases/makeOwnDashboard/README.md) | [Usuario](./context-user.svg) | Paneles | RF-008 | [ficha](../analysis/use-cases/makeOwnDashboard/README.md) | [ficha](../design/use-cases/makeOwnDashboard/README.md) | [ficha](../implementation/use-cases/makeOwnDashboard/README.md) | borrador |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | [Editor](./context-editor.svg) | Intercambio | RF-009 | [ficha](../analysis/use-cases/exportDashboards/README.md) | [ficha](../design/use-cases/exportDashboards/README.md) | [ficha](../implementation/use-cases/exportDashboards/README.md) | borrador |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | [Editor](./context-editor.svg) | Intercambio | RF-010 | [ficha](../analysis/use-cases/importDashboards/README.md) | [ficha](../design/use-cases/importDashboards/README.md) | [ficha](../implementation/use-cases/importDashboards/README.md) | borrador |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | [Auditor](./context-auditor.svg) | Administración | RF-011, RF-017 | [ficha](../analysis/use-cases/reviewAllDashboards/README.md) | [ficha](../design/use-cases/reviewAllDashboards/README.md) | [ficha](../implementation/use-cases/reviewAllDashboards/README.md) | borrador |
| UC-012 | [Olvidar los roles, cohortes y personas eliminados](./use-cases/forgetDeletedTargets/README.md) | [Sistema](./context-system.svg) | Audiencia | RF-012 | [ficha](../analysis/use-cases/forgetDeletedTargets/README.md) | [ficha](../design/use-cases/forgetDeletedTargets/README.md) | [ficha](../implementation/use-cases/forgetDeletedTargets/README.md) | borrador |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | [Integración](./context-integration.svg) | Audiencia | RF-013 | [ficha](../analysis/use-cases/addAudienceTypes/README.md) | [ficha](../design/use-cases/addAudienceTypes/README.md) | [ficha](../implementation/use-cases/addAudienceTypes/README.md) | borrador |
| UC-014 | [Crear un panel](./use-cases/createDashboard/README.md) | [Editor](./context-editor.svg) | Administración | RF-003 | [ficha](../analysis/use-cases/createDashboard/README.md) | [ficha](../design/use-cases/createDashboard/README.md) | [ficha](../implementation/use-cases/createDashboard/README.md) | borrador |
| UC-015 | [Cambiar el nombre y la descripción](./use-cases/editDashboardDetails/README.md) | [Editor](./context-editor.svg) | Administración | RF-003 | [ficha](../analysis/use-cases/editDashboardDetails/README.md) | [ficha](../design/use-cases/editDashboardDetails/README.md) | [ficha](../implementation/use-cases/editDashboardDetails/README.md) | borrador |
| UC-016 | [Duplicar un panel](./use-cases/duplicateDashboard/README.md) | [Editor](./context-editor.svg) | Administración | RF-003 | [ficha](../analysis/use-cases/duplicateDashboard/README.md) | [ficha](../design/use-cases/duplicateDashboard/README.md) | [ficha](../implementation/use-cases/duplicateDashboard/README.md) | borrador |
| UC-017 | [Eliminar un panel](./use-cases/deleteDashboard/README.md) | [Editor](./context-editor.svg), [Auditor](./context-auditor.svg) | Administración | RF-003, RF-011 | [ficha](../analysis/use-cases/deleteDashboard/README.md) | [ficha](../design/use-cases/deleteDashboard/README.md) | [ficha](../implementation/use-cases/deleteDashboard/README.md) | borrador |
| UC-018 | [Activar o desactivar un panel](./use-cases/changeDashboardStatus/README.md) | [Administrador](./context-administrator.svg) | Administración | RF-004 | [ficha](../analysis/use-cases/changeDashboardStatus/README.md) | [ficha](../design/use-cases/changeDashboardStatus/README.md) | [ficha](../implementation/use-cases/changeDashboardStatus/README.md) | borrador |
| UC-019 | [Abrir los paneles del sitio](./use-cases/openSiteDashboards/README.md) | [Administrador](./context-administrator.svg) | Administración | RF-017 | [ficha](../analysis/use-cases/openSiteDashboards/README.md) | [ficha](../design/use-cases/openSiteDashboards/README.md) | [ficha](../implementation/use-cases/openSiteDashboards/README.md) | borrador |
| UC-020 | [Abrir mis paneles](./use-cases/openOwnDashboards/README.md) | [Usuario](./context-user.svg) | Paneles | RF-008, RF-017 | [ficha](../analysis/use-cases/openOwnDashboards/README.md) | [ficha](../design/use-cases/openOwnDashboards/README.md) | [ficha](../implementation/use-cases/openOwnDashboards/README.md) | borrador |
| UC-021 | [Recordar mi elección](./use-cases/rememberChoice/README.md) | [Usuario](./context-user.svg) | Paneles | RF-002 | [ficha](../analysis/use-cases/rememberChoice/README.md) | [ficha](../design/use-cases/rememberChoice/README.md) | [ficha](../implementation/use-cases/rememberChoice/README.md) | borrador |
| UC-022 | [Plegar una sección](./use-cases/foldSection/README.md) | [Usuario](./context-user.svg) | Paneles | RF-015 | [ficha](../analysis/use-cases/foldSection/README.md) | [ficha](../design/use-cases/foldSection/README.md) | [ficha](../implementation/use-cases/foldSection/README.md) | borrador |
| UC-023 | [Previsualizar un panel](./use-cases/previewDashboard/README.md) | [Auditor](./context-auditor.svg) | Administración | RF-011 | [ficha](../analysis/use-cases/previewDashboard/README.md) | [ficha](../design/use-cases/previewDashboard/README.md) | [ficha](../implementation/use-cases/previewDashboard/README.md) | borrador |

### Diagrama de casos de uso

![Casos de uso](./use-case-overview.svg)

### Por actor

#### Administrador

![Administrador](./use-cases-administrator.svg)

#### Auditor

![Auditor](./use-cases-auditor.svg)

#### Editor

![Editor](./use-cases-editor.svg)

#### Integración

![Integración](./use-cases-integration.svg)

#### Sistema

![Sistema](./use-cases-system.svg)

#### Usuario

![Usuario](./use-cases-user.svg)

### Por paquete

#### Paneles

![Paneles](./use-cases-package_dashboards.svg)

#### Administración

![Administración](./use-cases-package_administration.svg)

#### Disposición

![Disposición](./use-cases-package_layout.svg)

#### Audiencia

![Audiencia](./use-cases-package_audience.svg)

#### Intercambio

![Intercambio](./use-cases-package_exchange.svg)

<!-- rup-flow:use-cases:end -->

## Convenciones

- El diagrama de contexto de un actor muestra las situaciones en que puede encontrarse; cada flecha es un caso de uso.
- La especificación de un caso de uso es una conversación entre el actor y el sistema: una línea gruesa es el flujo principal, una discontinua una alternativa y una de puntos un abandono. Los códigos `A1`, `A2`... son los de sus flujos alternativos.
- UC-003 ya no se usa: se dividió en UC-014 a UC-017.
