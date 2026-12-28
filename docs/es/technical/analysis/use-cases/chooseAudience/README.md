---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Elegir quién ve un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/chooseAudience/README.md) | **Análisis** | [Diseño](../../../design/use-cases/chooseAudience/README.md) | [Implementación](../../../implementation/use-cases/chooseAudience/README.md) | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/chooseAudience/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ChooseAudienceView | frontera | El diálogo con un campo por cada tipo de audiencia. |
| AudienceRuleController | control | Lee y sustituye las reglas de un panel. |
| AudienceTypeController | control | Reúne los tipos de audiencia propios y los de otros plugins. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |
| AudienceType | entidad | Un tipo de audiencia y la forma en que incluye a las personas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista se abre antes de salir y sale cuando `AudienceRuleController` indica que alguien ve el panel. |
| A2 | `AudienceRuleController` sustituye las reglas por ninguna. |
| A3 | La vista se cierra sin enviar nada. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Las reglas se sustituyen en conjunto y no una a una, de modo que el diálogo siempre muestra todo lo que se conserva.
