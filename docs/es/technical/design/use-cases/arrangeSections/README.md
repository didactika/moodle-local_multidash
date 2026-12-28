---
id: UC-005
name: arrangeSections
title: Organizar secciones y columnas
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Organizar secciones y columnas — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangeSections/README.md) | [Análisis](../../../analysis/use-cases/arrangeSections/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/arrangeSections/README.md) | [Pruebas](../../../implementation/use-cases/arrangeSections/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/arrangeSections/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `save_sections::execute` | servicio web | `classes/external/save_sections.php:57` |
| `manager::set_sections` | método | `classes/dashboard/manager.php:130` |
| `layout::relocations` | método | `classes/dashboard/layout.php:209` |
| `section::clean_widths` | método | `classes/dashboard/section.php:118` |
| `block_pages::relocate` | método | `classes/dashboard/block_pages.php:212` |
| `EditTools` (`keep`) | componente de React | `js/esm/src/EditTools.tsx:178` |
| `SectionTools` | componente de React | `js/esm/src/components/edit/SectionTools.tsx:56` |
| `ResizeHandle` | componente de React | `js/esm/src/components/edit/ResizeHandle.tsx:48` |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_save_sections` | `id`, `sections` (`id`, `widths`, `keepgaps`) | las secciones tal como quedan | falta la capacidad; **Panel de Moodle** |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (`sections`) |
| `block_instances`, `block_positions` | actualización (región de los bloques movidos) |
| Registro del sitio | creación (`dashboard_updated`) |
