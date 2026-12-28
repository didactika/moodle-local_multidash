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
| `save_sections::execute` | servicio web | `classes/external/save_sections.php:57` | sí |
| `manager::set_sections` | método | `classes/dashboard/manager.php:130` | sí |
| `layout::relocations` | método | `classes/dashboard/layout.php:209` | sí |
| `section::clean_widths` | método | `classes/dashboard/section.php:118` | sí |
| `block_pages::relocate` | método | `classes/dashboard/block_pages.php:212` | sí |
| `EditTools` (`keep`) | componente de React | `js/esm/src/EditTools.tsx:178` | sí |
| `SectionTools` | componente de React | `js/esm/src/components/edit/SectionTools.tsx:56` | sí |
| `ResizeHandle` | componente de React | `js/esm/src/components/edit/ResizeHandle.tsx:48` | sí |
| `engine/sections` | módulo | `js/esm/src/engine/sections.ts:77` | sí |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Las secciones se dividen y se añaden sobre el panel | flujo principal | `tests/behat/dashboards.feature:117` | pasa |
| Cambiar las secciones mueve los bloques | RN-005, A2 | `tests/manager_test.php:90` | pasa |
| Las anchuras y las secciones se corrigen | RN-004 | `tests/dashboard/layout_test.php:50` | pasa |
| Adónde van los bloques de una región que desaparece | RN-005 | `tests/dashboard/layout_test.php:93` | pasa |
| Las columnas vacías se mantienen cuando se pide | A6 | `tests/dashboard/layout_test.php:141` | pasa |
| Las secciones se envían como las espera el servidor | A6 | `js/esm/tests/repository.test.ts:62` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:238` | pasa |
| Sin prueba automática | A1, A3, A4, A5 |  | sin ejecutar |
