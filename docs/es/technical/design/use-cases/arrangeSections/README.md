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
| `save_sections::execute` | servicio web | `classes/external/save_sections.php:56` |
| `manager::set_sections` | servicio | `classes/dashboard/manager.php:118` |
| `layout::relocations` | objeto de valor | `classes/dashboard/layout.php:210` |
| `block_pages::relocate` | servicio | `classes/dashboard/block_pages.php:161` |
| `edit/index.js`, `edit/sections.js` | AMD | `amd/src/edit/` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_save_sections(id, sections)` | el id y `{id, widths}` de arriba abajo | las secciones tal como se guardaron | sin capacidad, Panel de Moodle |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (sections) |
| `block_instances`, `block_positions` | actualización (región de los bloques movidos) |
