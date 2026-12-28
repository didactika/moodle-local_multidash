---
id: UC-013
name: addAudienceTypes
title: Añadir tipos de audiencia
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Añadir tipos de audiencia — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/addAudienceTypes/README.md) | [Análisis](../../../analysis/use-cases/addAudienceTypes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/addAudienceTypes/README.md) | [Pruebas](../../../implementation/use-cases/addAudienceTypes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/addAudienceTypes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `audience_types::add` | gancho | `classes/hook/audience_types.php:40` |
| `registry::types` | método | `classes/audience/type/registry.php:38` |
| `audience_type` | clase | `classes/audience/type/audience_type.php:35` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `audience_types::add(audience_type $type)` | un tipo de audiencia | `void` | ninguno; mensaje para desarrolladores si el nombre no es válido |
| `audience_type::match_sql(string $targetfield, int $userid)` | campo del destino y persona | condición SQL y parámetros | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | lectura (`targettype`) |
