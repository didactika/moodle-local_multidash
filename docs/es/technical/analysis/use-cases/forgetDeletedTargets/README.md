---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, cohortes y personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, cohortes y personas eliminados — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | **Análisis** | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/forgetDeletedTargets/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleEvents | frontera | Los anuncios de Moodle que escucha el plugin. |
| AudienceRuleController | control | Lee y sustituye las reglas de un panel. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La frontera envía además `deleteOwned` a `DashboardController`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los bloques de los paneles personales los elimina Moodle con todo lo demás de la persona.
