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
| `resolver::choose` | método | `classes/audience/resolver.php` | sí |
| `resolver::remember` | método | `classes/audience/resolver.php` | sí |
| `set_remember` | servicio web | `classes/external/set_remember.php` | sí |
| Interruptor **Abrirlo la próxima vez** | módulo AMD | `amd/src/view/switcher.js` | sí |
| `preferences` | clase | `classes/preferences.php` | sí |
| `view_page::menu_html` | método | `classes/output/view_page.php` | sí |
| Menú | Mustache | `templates/view/switcher.mustache` | sí |
| Página del panel | página | `view.php` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| El panel actual sigue la elección | flujo principal | `tests/resolver_test.php` |
| La elección solo se recuerda cuando está permitido | A2, RN-002 | `tests/resolver_test.php` |
| Sin `switch`, el primero | RN-002 | `tests/resolver_test.php` |
| El interruptor guarda u olvida el panel en uso; nada que cambiar cuando el sitio no recuerda; requiere `view` | A2 | `tests/external/set_remember_test.php` |
| Una persona conserva el que elige | flujo principal | `tests/behat/dashboards.feature` |
| Una persona que recibe un solo panel no tiene a cuál cambiar | precondición | `tests/behat/dashboards.feature` |
