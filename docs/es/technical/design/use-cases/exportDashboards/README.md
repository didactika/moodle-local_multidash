---
id: UC-009
name: exportDashboards
title: Exportar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Exportar paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportDashboards/README.md) | [Análisis](../../../analysis/use-cases/exportDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/exportDashboards/README.md) | [Pruebas](../../../implementation/use-cases/exportDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/exportDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `export.php` | página | `export.php:83` |
| `access::can_export` | método | `classes/access.php:202` |
| `assignment_store::with_people` | método | `classes/audience/assignment_store.php:108` |
| `assignment_store::site_has_people` | método | `classes/audience/assignment_store.php:127` |
| `guardExport` | módulo AMD | `amd/src/list.js:339` |
| `exporter::export` | método | `classes/exchange/exporter.php:49` |
| `exporter::filename` | método | `classes/exchange/exporter.php:90` |
| `audience_type::export_target` | método | `classes/audience/type/audience_type.php:112` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `export.php?id=&sesskey=`, `export.php?scope=&sesskey=`, con `confirm=1` una vez aceptado | un panel, o la lista `site` u `own` | un fichero JSON, o la pregunta si lleva datos de personas y falta `confirm` | `error_notavailable` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | lectura |
| `block_instances`, `block_positions` | lectura |
| `role`, `cohort`, `user` | lectura |
