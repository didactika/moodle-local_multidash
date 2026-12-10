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
| `view.php?id=…&choose=1` | página | `view.php` |
| `resolver::choose` | servicio | `classes/audience/resolver.php:144` |
| `resolver::remember` | servicio | `classes/audience/resolver.php:167` |
| `preferences::remembers` | servicio | `classes/preferences.php:62` |
| `view_page::menu_html` | renderable | `classes/output/view_page.php:229` |
| `local_multidash_set_remember` | servicio web | `classes/external/set_remember.php` |
| `local_multidash/view/switcher` | módulo AMD | `amd/src/view/switcher.js` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `GET /local/multidash/view.php?id&choose=1&sesskey` | el id del panel | el panel elegido | sesskey no válida, panel no disponible |
| `local_multidash_set_remember(remember)` | si se recuerda la elección | `{remember}`, sin salir de la página | el sitio no recuerda, sin `view` |
| `GET /local/multidash/view.php?remember=0|1&sesskey` | si se recuerda la elección, sin JavaScript | el mismo panel | sesskey no válida |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `user_preferences` | escritura (`local_multidash_current`, `local_multidash_remember`) |
| `$SESSION` | escritura (elección de la sesión) |
