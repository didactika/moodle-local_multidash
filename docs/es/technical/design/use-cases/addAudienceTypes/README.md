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
| `audience_types` | gancho | `classes/hook/audience_types.php` |
| `registry::types` | registro | `classes/audience/type/registry.php:39` |
| `audience_type` | clase abstracta | `classes/audience/type/audience_type.php` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `\local_multidash\hook\audience_types::add(audience_type)` | un tipo de audiencia | ninguna | nombre no válido u ocupado (se omite) |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | lectura y escritura de las reglas del nuevo tipo (`targettype`) |
