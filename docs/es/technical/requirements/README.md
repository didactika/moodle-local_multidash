---
id: REQ
status: draft
origin: requirements
sourceOfTruth: model
---

# Requisitos

## Índice

- [Actores](./actors.md)
- [Catálogo de requisitos](./requirements.md)

## Casos de uso

<!-- rup-flow:use-cases:start -->

| ID | Caso de uso | Actor | Paquete | Requisito | Análisis | Diseño | Implementación | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | Usuario | Paneles | RF-001 | [ficha](../analysis/use-cases/openDashboard/README.md) | [ficha](../design/use-cases/openDashboard/README.md) | [ficha](../implementation/use-cases/openDashboard/README.md) | borrador |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | Usuario | Paneles | RF-002 | [ficha](../analysis/use-cases/switchDashboard/README.md) | [ficha](../design/use-cases/switchDashboard/README.md) | [ficha](../implementation/use-cases/switchDashboard/README.md) | borrador |
| UC-003 | [Crear, cambiar y eliminar un panel del sitio](./use-cases/manageDashboards/README.md) | Administrador | Administración | RF-003 | [ficha](../analysis/use-cases/manageDashboards/README.md) | [ficha](../design/use-cases/manageDashboards/README.md) | [ficha](../implementation/use-cases/manageDashboards/README.md) | borrador |
| UC-004 | [Ordenar, activar y desactivar los paneles](./use-cases/orderDashboards/README.md) | Administrador | Administración | RF-004 | [ficha](../analysis/use-cases/orderDashboards/README.md) | [ficha](../design/use-cases/orderDashboards/README.md) | [ficha](../implementation/use-cases/orderDashboards/README.md) | borrador |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | Editor | Disposición | RF-005 | [ficha](../analysis/use-cases/arrangeSections/README.md) | [ficha](../design/use-cases/arrangeSections/README.md) | [ficha](../implementation/use-cases/arrangeSections/README.md) | borrador |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | Editor | Disposición | RF-006 | [ficha](../analysis/use-cases/designDashboard/README.md) | [ficha](../design/use-cases/designDashboard/README.md) | [ficha](../implementation/use-cases/designDashboard/README.md) | borrador |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | Administrador | Audiencia | RF-007 | [ficha](../analysis/use-cases/chooseAudience/README.md) | [ficha](../design/use-cases/chooseAudience/README.md) | [ficha](../implementation/use-cases/chooseAudience/README.md) | borrador |
| UC-008 | [Hacerse un panel propio](./use-cases/makeOwnDashboard/README.md) | Usuario | Paneles | RF-008 | [ficha](../analysis/use-cases/makeOwnDashboard/README.md) | [ficha](../design/use-cases/makeOwnDashboard/README.md) | [ficha](../implementation/use-cases/makeOwnDashboard/README.md) | borrador |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | Editor | Intercambio | RF-009 | [ficha](../analysis/use-cases/exportDashboards/README.md) | [ficha](../design/use-cases/exportDashboards/README.md) | [ficha](../implementation/use-cases/exportDashboards/README.md) | borrador |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | Administrador | Intercambio | RF-010 | [ficha](../analysis/use-cases/importDashboards/README.md) | [ficha](../design/use-cases/importDashboards/README.md) | [ficha](../implementation/use-cases/importDashboards/README.md) | borrador |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | Auditor | Administración | RF-011 | [ficha](../analysis/use-cases/reviewAllDashboards/README.md) | [ficha](../design/use-cases/reviewAllDashboards/README.md) | [ficha](../implementation/use-cases/reviewAllDashboards/README.md) | borrador |
| UC-012 | [Olvidar los roles, las cohortes y las personas eliminados](./use-cases/forgetDeletedTargets/README.md) | Sistema | Audiencia | RF-012 | [ficha](../analysis/use-cases/forgetDeletedTargets/README.md) | [ficha](../design/use-cases/forgetDeletedTargets/README.md) | [ficha](../implementation/use-cases/forgetDeletedTargets/README.md) | borrador |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | Integración | Audiencia | RF-013 | [ficha](../analysis/use-cases/addAudienceTypes/README.md) | [ficha](../design/use-cases/addAudienceTypes/README.md) | [ficha](../implementation/use-cases/addAudienceTypes/README.md) | borrador |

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

<!-- rup-flow:use-cases:end -->

El índice y sus diagramas se generan a partir de las fichas de los casos de uso con el comando `index`. Edite las fichas (front matter: `actor`, `package`, `includes`, `extends`), no este bloque.

## Convenciones

- `specification.puml` es la fuente de verdad del comportamiento de un caso de uso: un diagrama de estados con la conversación Actor/Sistema.
- `wireframes.puml` es el prototipo de la interfaz, aunque contenga una sola pantalla.
- Cada carpeta de caso de uso contiene `README.md`, `specification.puml` y `wireframes.puml`.
