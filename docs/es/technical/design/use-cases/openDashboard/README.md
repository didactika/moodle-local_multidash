---
id: UC-001
name: openDashboard
title: Abrir el panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Abrir el panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDashboard/README.md) | [Análisis](../../../analysis/use-cases/openDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openDashboard/README.md) | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `hook_callbacks::after_config` | callback de gancho | `classes/hook_callbacks.php:45` |
| `resolver::available` | servicio | `classes/audience/resolver.php:53` |
| `resolver::current` | servicio | `classes/audience/resolver.php:121` |
| `view_page` | renderable | `classes/output/view_page.php:55` |
| `view.php` | página | `view.php` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `GET /local/multidash/view.php` | `id` (opcional), `choose`, `edit`, `remember` | la página del panel | sin sesión iniciada, panel no disponible |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | lectura |
| `local_multidash_assign` | lectura |
| `user_preferences` | lectura |
| `block_instances`, `block_positions` | lectura |
