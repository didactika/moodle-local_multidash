---
id: UC-008
name: makeOwnDashboard
title: Hacerse un panel propio
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacerse un panel propio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/makeOwnDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| Página de copia | página | `copy.php` | sí |
| Mis paneles | página | `mine.php` | sí |
| `manager::duplicate` | método | `classes/dashboard/manager.php` | sí |
| `access::can_create_own` | método | `classes/access.php` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Duplicar | flujo principal | `tests/manager_test.php` |
| Una persona solo cambia los suyos | A3, RN-007 | `tests/external/dashboards_test.php` |
| Una persona se hace su propia copia de un panel con un bloque de texto y la abre | flujo principal | `tests/behat/dashboards.feature` |
