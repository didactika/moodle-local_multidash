---
id: UC-021
name: rememberChoice
title: Recordar mi elección
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Recordar mi elección — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/rememberChoice/README.md) | [Análisis](../../../analysis/use-cases/rememberChoice/README.md) | [Diseño](../../../design/use-cases/rememberChoice/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/rememberChoice/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/rememberChoice/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `set_remember::execute` | servicio web | `classes/external/set_remember.php:53` | sí |
| `resolver::remember` | método | `classes/audience/resolver.php:168` | sí |
| `preferences::site_remembers` | método | `classes/preferences.php:51` | sí |
| `Switcher` (`turn`) | componente de React | `js/esm/src/Switcher.tsx:51` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Al cambiarlo se conserva o se olvida el panel en uso | flujo principal, A1 | `tests/external/set_remember_test.php:48` | pasa |
| Se rechaza cuando el sitio no conserva las elecciones | A2 | `tests/external/set_remember_test.php:76` | pasa |
| Se rechaza sin acceso a los paneles | precondición | `tests/external/set_remember_test.php:92` | pasa |
| La elección se conserva solo cuando se permite | RN-002 | `tests/resolver_test.php:110` | pasa |
| La casilla cambia en el sitio y se conserva | flujo principal | `js/esm/tests/Switcher.test.tsx:33` | pasa |
| La casilla vuelve atrás cuando no se puede conservar | A2 | `js/esm/tests/Switcher.test.tsx:46` | pasa |
