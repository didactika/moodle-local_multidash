---
id: UC-002
name: switchDashboard
title: Cambiar de panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Cambiar de panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchDashboard/README.md) | [Análisis](../../../analysis/use-cases/switchDashboard/README.md) | [Diseño](../../../design/use-cases/switchDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/switchDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/switchDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `view.php` | página | `view.php:41` | sí |
| `view_page` (menú) | renderable | `classes/output/view_page.php:353` | sí |
| `resolver::choose` | método | `classes/audience/resolver.php:145` | sí |
| `resolver::is_available` | método | `classes/audience/resolver.php:115` | sí |
| `templates/view/switcher` | plantilla | `templates/view/switcher.mustache` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Una persona va al primer panel que recibe y conserva el que elige | flujo principal | `tests/behat/dashboards.feature:31` | pasa |
| Quien recibe un solo panel no tiene a cuál cambiar | precondición | `tests/behat/dashboards.feature:42` | pasa |
| El panel en uso sigue la elección | RN-002 | `tests/resolver_test.php:83` | pasa |
| La elección se conserva solo cuando se permite | RN-002 | `tests/resolver_test.php:110` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
