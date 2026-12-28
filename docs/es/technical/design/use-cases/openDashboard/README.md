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
| `hook_callbacks::after_config` | gancho | `classes/hook_callbacks.php:43` |
| `hook_callbacks::before_http_headers` | gancho | `classes/hook_callbacks.php:76` |
| `hook_callbacks::extend_default_homepage` | gancho | `classes/hook_callbacks.php:129` |
| `view.php` | página | `view.php:75` |
| `resolver::available` | método | `classes/audience/resolver.php:56` |
| `resolver::current` | método | `classes/audience/resolver.php:125` |
| `view_page` | renderable | `classes/output/view_page.php:46` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `resolver::current(int $userid)` | id de la persona | `?dashboard` | ninguno; `null` cuando no hay ninguno disponible |
| `view.php?id=` | id de un panel | la página | aviso `error_notavailable` y redirección |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | lectura |
| `user_preferences` | lectura |
| `block_instances`, `block_positions` | lectura, por los bloques de Moodle |
