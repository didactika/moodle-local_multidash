---
id: UC-021
name: rememberChoice
title: Recordar mi elección
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Recordar mi elección — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/rememberChoice/README.md) | [Análisis](../../../analysis/use-cases/rememberChoice/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/rememberChoice/README.md) | [Pruebas](../../../implementation/use-cases/rememberChoice/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/rememberChoice/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `set_remember::execute` | servicio web | `classes/external/set_remember.php:53` |
| `resolver::remember` | método | `classes/audience/resolver.php:168` |
| `preferences::site_remembers` | método | `classes/preferences.php:51` |
| `Switcher` (`turn`) | componente de React | `js/esm/src/Switcher.tsx:37` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_set_remember` | `remember` | `remember` | falta `local/multidash:view`; el sitio no conserva las elecciones |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `user_preferences` | actualización (`local_multidash_remember`, `local_multidash_current`) |
