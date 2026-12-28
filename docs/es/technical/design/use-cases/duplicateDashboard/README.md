---
id: UC-016
name: duplicateDashboard
title: Duplicar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/duplicateDashboard/README.md) | [Análisis](../../../analysis/use-cases/duplicateDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/duplicateDashboard/README.md) | [Pruebas](../../../implementation/use-cases/duplicateDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/duplicateDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `duplicate_dashboard::execute` | servicio web | `classes/external/duplicate_dashboard.php:52` |
| `manager::duplicate` | método | `classes/dashboard/manager.php:178` |
| `block_pages::copy` | método | `classes/dashboard/block_pages.php:40` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_duplicate_dashboard` | `id` | primera página de su lista | falta la capacidad; no es el dueño; **Panel de Moodle** |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | creación |
| `block_instances`, `block_positions` | creación |
| Registro del sitio | creación (`dashboard_created`) |
