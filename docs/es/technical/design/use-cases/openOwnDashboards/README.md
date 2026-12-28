---
id: UC-020
name: openOwnDashboards
title: Abrir mis paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Abrir mis paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openOwnDashboards/README.md) | [Análisis](../../../analysis/use-cases/openOwnDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openOwnDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openOwnDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openOwnDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `mine.php` | página | `mine.php:43` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `store::matching` | método | `classes/dashboard/store.php:109` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `own`, `search`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | falta `local/multidash:manageown` o `local/multidash:view` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `block_instances` | lectura |
