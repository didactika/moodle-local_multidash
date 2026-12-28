---
id: UC-001
name: openDashboard
title: Abrir el panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Abrir el panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDashboard/README.md) | [Análisis](../../../analysis/use-cases/openDashboard/README.md) | [Diseño](../../../design/use-cases/openDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `hook_callbacks::after_config` | gancho | `classes/hook_callbacks.php:43` | sí |
| `hook_callbacks::before_http_headers` | gancho | `classes/hook_callbacks.php:76` | sí |
| `hook_callbacks::extend_default_homepage` | gancho | `classes/hook_callbacks.php:129` | sí |
| `view.php` | página | `view.php:75` | sí |
| `resolver::available` | método | `classes/audience/resolver.php:56` | sí |
| `resolver::current` | método | `classes/audience/resolver.php:125` | sí |
| `view_page` | renderable | `classes/output/view_page.php:46` | sí |
| `templates/view/page` | plantilla | `templates/view/page.mustache` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Una persona va al primer panel que recibe y conserva el que elige | flujo principal | `tests/behat/dashboards.feature:31` | pasa |
| Quien no recibe ninguno conserva el estándar | A1 | `tests/behat/dashboards.feature:48` | pasa |
| Los paneles disponibles con cada tipo de audiencia | RN-001, RN-003 | `tests/resolver_test.php:45` | pasa |
| El panel en uso sigue la elección | RN-002 | `tests/resolver_test.php:82` | pasa |
| Sin la capacidad de cambiar se encuentra el primero | RN-002 | `tests/resolver_test.php:170` | pasa |
| Ningún panel disponible | A1 | `tests/resolver_test.php:191` | pasa |
| Las secciones plegadas siguen el ajuste | A3 | `tests/resolver_test.php:150` | pasa |
| Las regiones de un panel | flujo principal | `tests/output/view_page_test.php:38` | pasa |
| Sin prueba automática | A2, A4 |  | sin ejecutar |
