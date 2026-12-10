---
id: UC-008
name: makeOwnDashboard
title: Hacerse un panel propio
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacerse un panel propio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/makeOwnDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `copy.php` | página | `copy.php` |
| `manager::duplicate` | servicio | `classes/dashboard/manager.php:165` |
| `resolver::choose` | servicio | `classes/audience/resolver.php:141` |
| `mine.php` | página | `mine.php` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `GET /local/multidash/copy.php?id&sesskey` | el id del panel | la copia, abierta | sin capacidad, Panel de Moodle, no disponible |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | inserción |
| `block_instances`, `block_positions` | inserción |
| `user_preferences` | escritura (elección) |
