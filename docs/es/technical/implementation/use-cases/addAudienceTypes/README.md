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
| `audience_types::add` | gancho | `classes/hook/audience_types.php:40` | sí |
| `registry::types` | método | `classes/audience/type/registry.php:38` | sí |
| `audience_type` | clase | `classes/audience/type/audience_type.php:35` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Un tipo añadido por otro plugin | flujo principal | `tests/audience/registry_test.php:55` | pasa |
| Los cuatro tipos que trae el plugin | flujo principal | `tests/audience/registry_test.php:46` | pasa |
| Un tipo con un nombre no válido | A1, RN-013 | `tests/audience/registry_test.php:81` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
