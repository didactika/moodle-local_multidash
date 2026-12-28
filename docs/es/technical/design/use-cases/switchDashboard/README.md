---
id: UC-002
name: switchDashboard
title: Cambiar de panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Cambiar de panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchDashboard/README.md) | [Análisis](../../../analysis/use-cases/switchDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/switchDashboard/README.md) | [Pruebas](../../../implementation/use-cases/switchDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/switchDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `view.php` | página | `view.php:41` |
| `view_page` (menú) | renderable | `classes/output/view_page.php:350` |
| `resolver::choose` | método | `classes/audience/resolver.php:145` |
| `resolver::is_available` | método | `classes/audience/resolver.php:115` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `view.php?id=&choose=1&sesskey=` | id de un panel disponible | el panel | clave de sesión no válida; falta `local/multidash:switch` |
| `resolver::choose(int $userid, dashboard $dashboard)` | persona y panel | `void` | `error_notavailable` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| caché de sesión `current` | actualización |
| `user_preferences` (`local_multidash_current`) | actualización, cuando las elecciones se conservan |
