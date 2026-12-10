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
| `export.php` | página | `export.php` |
| `exporter::export` | servicio | `classes/exchange/exporter.php:50` |
| `exporter::filename` | servicio | `classes/exchange/exporter.php:91` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `GET /local/multidash/export.php?id|scope&sesskey` | un panel o una lista | el fichero JSON | sin capacidad |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `block_instances`, `block_positions`, `files` | lectura |
