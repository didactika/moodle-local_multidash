---
id: UC-008
name: makeOwnDashboard
title: Hacerse un panel propio
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacerse un panel propio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/makeOwnDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Menú del panel | frontera | Ofrece **Hacer mi propia copia** y **Mis paneles**. |
| Mis paneles | frontera | La lista de los paneles personales. |
| Gestor de paneles | control | Duplica para un dueño. |
| Resolvedor | control | Conserva la copia como la elección. |
| Panel | entidad | El panel personal, con su dueño. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los bloques de un panel personal viven en el contexto de usuario de su dueño, de modo que la API de privacidad y la eliminación del usuario los alcanzan.
