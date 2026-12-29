---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Diseño

## Arquitectura

Varios paneles es un plugin local de Moodle con tres capas:

- **Puntos de entrada**: las páginas (`view.php`, `manage.php`, `mine.php`, `report.php`, `edit.php`, `copy.php`, `export.php`), nueve funciones de servicio web, tres formularios dinámicos, las funciones de tres ganchos, tres observadores de eventos, un proveedor de mensajes, y los componentes de React de las listas y del modo edición.
- **Servicios**: `dashboard\manager` cambia los paneles; `dashboard\block_pages` se ocupa de sus bloques; `dashboard\deletion_notice` avisa al propietario de un panel eliminado; `audience\resolver` decide quién ve qué; `exchange\exporter` y `exchange\importer` llevan paneles entre sitios; `audience\type\*` definen los tipos de audiencia; `access` reúne todas las comprobaciones de permisos; `event\dashboard_*` son lo que se escribe en el registro del sitio.
- **Persistencia**: dos tablas, `local_multidash_dash` y `local_multidash_assign`, una caché de sesión, y las instancias de bloques y las preferencias de usuario de Moodle.

Tres decisiones dan forma al diseño: los bloques son los de Moodle (DEC-001), una región lleva el nombre de su sección (DEC-002) y cada tipo de audiencia es una condición de una única consulta (DEC-003). Sus razones están en el [registro de decisiones](../quality/decision-log.md).

## Clases de diseño

![Paquetes](./class-diagram.svg)

### Paneles

![Clases de los paneles](./class-diagram-dashboard.svg)

### Audiencia

![Clases de la audiencia](./class-diagram-audience.svg)

### Intercambio

![Clases del intercambio](./class-diagram-exchange.svg)

## Componentes

![Componentes](./components/components.svg)

## Modelo de datos

![Modelo de datos](./data-model/data-model.svg)

Un panel no tiene clave ajena hacia sus bloques: le pertenecen por la subpágina `mdash-<id>` del tipo de página `my-index`.

## Despliegue

![Despliegue](./deployment/deployment.svg)

## Realizaciones de casos de uso

| ID | Caso de uso | Secuencia |
| --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | [secuencia](./use-cases/openDashboard/sequence.svg) |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | [secuencia](./use-cases/switchDashboard/sequence.svg) |
| UC-004 | [Ordenar los paneles](./use-cases/orderDashboards/README.md) | [secuencia](./use-cases/orderDashboards/sequence.svg) |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | [secuencia](./use-cases/arrangeSections/sequence.svg) |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | [secuencia](./use-cases/designDashboard/sequence.svg) |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | [secuencia](./use-cases/chooseAudience/sequence.svg) |
| UC-008 | [Hacer una copia personal de un panel](./use-cases/makeOwnDashboard/README.md) | [secuencia](./use-cases/makeOwnDashboard/sequence.svg) |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | [secuencia](./use-cases/exportDashboards/sequence.svg) |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | [secuencia](./use-cases/importDashboards/sequence.svg) |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | [secuencia](./use-cases/reviewAllDashboards/sequence.svg) |
| UC-012 | [Olvidar los roles, cohortes y personas eliminados](./use-cases/forgetDeletedTargets/README.md) | [secuencia](./use-cases/forgetDeletedTargets/sequence.svg) |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | [secuencia](./use-cases/addAudienceTypes/sequence.svg) |
| UC-014 | [Crear un panel](./use-cases/createDashboard/README.md) | [secuencia](./use-cases/createDashboard/sequence.svg) |
| UC-015 | [Cambiar el nombre y la descripción](./use-cases/editDashboardDetails/README.md) | [secuencia](./use-cases/editDashboardDetails/sequence.svg) |
| UC-016 | [Duplicar un panel](./use-cases/duplicateDashboard/README.md) | [secuencia](./use-cases/duplicateDashboard/sequence.svg) |
| UC-017 | [Eliminar un panel](./use-cases/deleteDashboard/README.md) | [secuencia](./use-cases/deleteDashboard/sequence.svg) |
| UC-018 | [Activar o desactivar un panel](./use-cases/changeDashboardStatus/README.md) | [secuencia](./use-cases/changeDashboardStatus/sequence.svg) |
| UC-019 | [Abrir los paneles del sitio](./use-cases/openSiteDashboards/README.md) | [secuencia](./use-cases/openSiteDashboards/sequence.svg) |
| UC-020 | [Abrir mis paneles](./use-cases/openOwnDashboards/README.md) | [secuencia](./use-cases/openOwnDashboards/sequence.svg) |
| UC-021 | [Recordar mi elección](./use-cases/rememberChoice/README.md) | [secuencia](./use-cases/rememberChoice/sequence.svg) |
| UC-022 | [Plegar una sección](./use-cases/foldSection/README.md) | [secuencia](./use-cases/foldSection/sequence.svg) |
| UC-023 | [Previsualizar un panel](./use-cases/previewDashboard/README.md) | [secuencia](./use-cases/previewDashboard/sequence.svg) |

## Configuración del proyecto

Véase [project-configuration.md](./project-configuration.md).
