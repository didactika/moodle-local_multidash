---
id: UC-023
name: previewDashboard
title: Previsualizar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Previsualizar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/previewDashboard/README.md) | [Análisis](../../../analysis/use-cases/previewDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/previewDashboard/README.md) | [Pruebas](../../../implementation/use-cases/previewDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/previewDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `view.php` | página | `view.php:162` |
| `access::can_preview` | método | `classes/access.php:106` |
| `view_page::set_up_blocks` | método | `classes/output/view_page.php:100` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `view.php?id=` | id de un panel | la página con el aviso | aviso `error_notavailable` y redirección |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `block_instances` | lectura |
