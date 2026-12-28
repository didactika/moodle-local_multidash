---
id: UC-008
name: makeOwnDashboard
title: Hacer una copia personal de un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacer una copia personal de un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/makeOwnDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `copy.php` | página | `copy.php:49` | sí |
| `manager::duplicate` | método | `classes/dashboard/manager.php:178` | sí |
| `block_pages::copy` | método | `classes/dashboard/block_pages.php:40` | sí |
| `resolver::choose` | método | `classes/audience/resolver.php:145` | sí |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Una persona hace su propia copia de un panel y la abre | flujo principal | `tests/behat/dashboards.feature:77` | pasa |
| Duplicar copia el diseño, la disposición y los bloques | RN-008 | `tests/manager_test.php:157` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:237` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
