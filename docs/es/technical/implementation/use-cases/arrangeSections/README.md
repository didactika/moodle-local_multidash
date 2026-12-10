---
id: UC-005
name: arrangeSections
title: Organizar secciones y columnas
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Organizar secciones y columnas — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangeSections/README.md) | [Análisis](../../../analysis/use-cases/arrangeSections/README.md) | [Diseño](../../../design/use-cases/arrangeSections/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/arrangeSections/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/arrangeSections/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `save_sections` | servicio web | `classes/external/save_sections.php` | sí |
| `layout`, `section` | clases | `classes/dashboard/layout.php`, `classes/dashboard/section.php` | sí |
| `block_pages::relocate` | método | `classes/dashboard/block_pages.php` | sí |
| `edit_tools` | renderable | `classes/output/edit_tools.php` | sí |
| Modo edición | AMD | `amd/src/edit/index.js`, `amd/src/edit/sections.js` | sí |
| Plantillas | Mustache | `templates/edit/*.mustache` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Valores predeterminados, depuración, regiones, reubicaciones, etiqueta | RN-004, RN-005 | `tests/dashboard/layout_test.php` |
| Fijar las secciones mueve los bloques | flujo principal, RN-005 | `tests/manager_test.php` |
| Las secciones se dividen y se añaden en el panel sin salir de él | flujo principal | `tests/behat/dashboards.feature` |
