---
id: UC-018
name: changeDashboardStatus
title: Activar o desactivar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeDashboardStatus/README.md) | [Análisis](../../../analysis/use-cases/changeDashboardStatus/README.md) | [Diseño](../../../design/use-cases/changeDashboardStatus/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/changeDashboardStatus/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/changeDashboardStatus/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `set_enabled::execute` | servicio web | `classes/external/set_enabled.php:54` | sí |
| `access::can_toggle` | método | `classes/access.php:255` | sí |
| `manager::set_enabled` | método | `classes/dashboard/manager.php:156` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` | sí |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador ordena, desactiva y elimina paneles desde la lista | flujo principal | `tests/behat/dashboards.feature:58` | pasa |
| Quien gestiona cambia la lista del sitio | flujo principal | `tests/external/dashboards_test.php:53` | pasa |
| El panel estándar está protegido | A1 | `tests/manager_test.php:120` | pasa |
| Un panel personal está siempre activado | RN-017 | `tests/external/dashboards_test.php:202` | pasa |
| Un cambio que falla se avisa y la lista queda como estaba | A2 | `js/esm/tests/Dashboards.test.tsx:194` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:238` | pasa |
