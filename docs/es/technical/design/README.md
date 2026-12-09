---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Diseño

## Arquitectura

Multiple dashboards es un plugin local de Moodle con tres capas:

- **Puntos de entrada**: las páginas (`view.php`, `manage.php`, `mine.php`, `report.php`, `edit.php`, `copy.php`, `export.php`), ocho funciones de servicio web, tres formularios dinámicos, los ganchos `after_config`, `before_http_headers` y `extend_default_homepage`, tres observadores de eventos y los módulos AMD de las listas y del modo edición.
- **Servicios**: `dashboard\manager` cambia los paneles; `dashboard\block_pages` gestiona sus bloques; `audience\resolver` decide quién ve qué; `exchange\exporter` y `exchange\importer` llevan paneles entre sitios; `audience\type\*` definen los tipos de audiencia.
- **Persistencia**: dos tablas, `local_multidash_dash` y `local_multidash_assign`, más las instancias de bloque y las preferencias de usuario de Moodle.

Tres decisiones dan forma al diseño. Primero, **los bloques son bloques de Moodle**: cada panel es la subpágina `mdash-<id>` del tipo de página `my-index`, en el contexto del sistema o en el contexto de usuario de su dueño, de modo que añadir, configurar y mover bloques es lo que Moodle ya hace. Segundo, **la disposición nombra sus regiones según identificadores estables de las secciones** (`md-<section>-<column>`), de modo que mover una sección nunca mueve sus bloques, y solo las regiones que desaparecen reubican bloques. Tercero, **cada tipo de audiencia aporta una condición SQL**, de modo que los paneles de una persona se leen en una sola consulta y otros plugins pueden añadir tipos mediante un gancho.

## Clases de diseño

![Clases de diseño](./class-diagram.svg)

## Componentes

![Componentes](./components/components.svg)

## Modelo de datos

![Modelo de datos](./data-model/data-model.svg)

## Realizaciones de casos de uso

| ID | Caso de uso | Secuencia |
| --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | [secuencia](./use-cases/openDashboard/sequence.svg) |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | [secuencia](./use-cases/switchDashboard/sequence.svg) |
| UC-003 | [Crear, cambiar y eliminar un panel del sitio](./use-cases/manageDashboards/README.md) | [secuencia](./use-cases/manageDashboards/sequence.svg) |
| UC-004 | [Ordenar, activar y desactivar los paneles](./use-cases/orderDashboards/README.md) | [secuencia](./use-cases/orderDashboards/sequence.svg) |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | [secuencia](./use-cases/arrangeSections/sequence.svg) |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | [secuencia](./use-cases/designDashboard/sequence.svg) |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | [secuencia](./use-cases/chooseAudience/sequence.svg) |
| UC-008 | [Hacerse un panel propio](./use-cases/makeOwnDashboard/README.md) | [secuencia](./use-cases/makeOwnDashboard/sequence.svg) |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | [secuencia](./use-cases/exportDashboards/sequence.svg) |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | [secuencia](./use-cases/importDashboards/sequence.svg) |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | [secuencia](./use-cases/reviewAllDashboards/sequence.svg) |
| UC-012 | [Olvidar los roles, las cohortes y las personas eliminados](./use-cases/forgetDeletedTargets/README.md) | [secuencia](./use-cases/forgetDeletedTargets/sequence.svg) |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | [secuencia](./use-cases/addAudienceTypes/sequence.svg) |
