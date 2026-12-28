---
id: UC-008
name: makeOwnDashboard
title: Hacer una copia personal de un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacer una copia personal de un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/makeOwnDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `copy.php` | página | `copy.php:49` |
| `manager::duplicate` | método | `classes/dashboard/manager.php:178` |
| `block_pages::copy` | método | `classes/dashboard/block_pages.php:40` |
| `resolver::choose` | método | `classes/audience/resolver.php:145` |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `copy.php?id=&sesskey=` | id del panel | redirección a la copia | `error_notavailable`; falta `local/multidash:manageown` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | creación |
| `block_instances`, `block_positions` | creación |
| caché de sesión `current` | actualización |
| Registro del sitio | creación (`dashboard_created`) |
