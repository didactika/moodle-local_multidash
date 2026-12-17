---
id: UC-006
name: designDashboard
title: Diseñar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Diseñar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/designDashboard/README.md) | [Análisis](../../../analysis/use-cases/designDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/designDashboard/README.md) | [Pruebas](../../../implementation/use-cases/designDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/designDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `save_design::execute` | servicio web | `classes/external/save_design.php:69` |
| `style` | comprobaciones de valores | `classes/dashboard/style.php` |
| `local/edit/design.js` | AMD | `amd/src/local/edit/design.js` |
| `local/edit/themecolours.js` | AMD | `amd/src/local/edit/themecolours.js` |
| `design_panel.mustache` | plantilla | `templates/edit/design_panel.mustache` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_save_design(id, showtitle, showdescription, width, drawer, surface, density, accent)` | el diseño | el diseño tal como se guardó | sin capacidad, Panel de Moodle |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (showtitle, showdescription, width, drawer, surface, density, accent) |
