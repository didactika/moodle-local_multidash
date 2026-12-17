---
id: UC-013
name: addAudienceTypes
title: Añadir tipos de audiencia
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Añadir tipos de audiencia — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/addAudienceTypes/README.md) | [Análisis](../../../analysis/use-cases/addAudienceTypes/README.md) | [Diseño](../../../design/use-cases/addAudienceTypes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/addAudienceTypes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/addAudienceTypes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `audience_types` | gancho | `classes/hook/audience_types.php` | sí |
| `registry` | clase | `classes/audience/type/registry.php` | sí |
| `audience_type` | clase abstracta | `classes/audience/type/audience_type.php` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Tipo de otro plugin | flujo principal | `tests/audience/registry_test.php` |
| Nombre no válido | A1, RN-013 | `tests/audience/registry_test.php` |
