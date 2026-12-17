---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, las cohortes y las personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, las cohortes y las personas eliminados — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/forgetDeletedTargets/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `observer` | clase | `classes/observer.php` | sí |
| Eventos | definición | `db/events.php` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Observadores | flujo principal | `tests/manager_test.php` |
| Privacidad: eliminar para un usuario | flujo principal | `tests/privacy/provider_test.php` |
