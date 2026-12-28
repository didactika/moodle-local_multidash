---
id: UC-013
name: addAudienceTypes
title: Añadir tipos de audiencia
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Añadir tipos de audiencia — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/addAudienceTypes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/addAudienceTypes/README.md) | [Implementación](../../../implementation/use-cases/addAudienceTypes/README.md) | [Pruebas](../../../implementation/use-cases/addAudienceTypes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/addAudienceTypes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| AudienceTypesApi | frontera | El lugar donde los demás plugins entregan sus tipos. |
| AudienceTypeController | control | Reúne los tipos de audiencia propios y los de otros plugins. |
| AudienceType | entidad | Un tipo de audiencia y la forma en que incluye a las personas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkName` lo rechaza y `AudienceTypeController` no lo añade. |
| A2 | `AudienceTypeController` ya no tiene el tipo, así que nadie cumple sus reglas. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los cuatro tipos del plugin se añaden de la misma forma que los de otros, de modo que no tienen ninguna ventaja sobre ellos.
