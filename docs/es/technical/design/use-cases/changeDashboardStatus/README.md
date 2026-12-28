---
id: UC-018
name: changeDashboardStatus
title: Activar o desactivar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeDashboardStatus/README.md) | [Análisis](../../../analysis/use-cases/changeDashboardStatus/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Pruebas](../../../implementation/use-cases/changeDashboardStatus/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/changeDashboardStatus/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `set_enabled::execute` | servicio web | `classes/external/set_enabled.php:54` |
| `access::can_toggle` | método | `classes/access.php:255` |
| `manager::set_enabled` | método | `classes/dashboard/manager.php:156` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_set_enabled` | `id`, `enabled` | primera página de su lista | falta la capacidad; un panel personal |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (`enabled`) |
| Registro del sitio | creación (`dashboard_updated`) |
