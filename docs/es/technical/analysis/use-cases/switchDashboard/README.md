---
id: UC-002
name: switchDashboard
title: Cambiar de panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Cambiar de panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/switchDashboard/README.md) | [Implementación](../../../implementation/use-cases/switchDashboard/README.md) | [Pruebas](../../../implementation/use-cases/switchDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/switchDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| SwitchDashboardView | frontera | El menú con los paneles de la persona. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `ChoiceController` guarda el estándar y la vista abre el Área personal estándar. |
| A2 | `checkAvailable` responde que no; la elección no se guarda. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La elección de la sesión y la conservada son dos atributos de `Choice`: la primera existe siempre tras cambiar; la segunda, solo cuando el sitio y la persona lo quieren.
