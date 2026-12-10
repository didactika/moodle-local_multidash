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
| Gancho | frontera | El punto donde otros plugins añaden tipos. |
| Registro | control | Reúne los tipos del núcleo y los añadidos. |
| Tipo de audiencia | entidad | Un tipo: su nombre, su etiqueta, su selector, su criterio de coincidencia y su intercambio. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los tipos del núcleo van primero, de modo que otro plugin no puede ocupar sus nombres.
