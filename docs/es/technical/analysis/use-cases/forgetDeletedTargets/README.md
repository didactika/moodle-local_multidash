---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, las cohortes y las personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, las cohortes y las personas eliminados — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | **Análisis** | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/forgetDeletedTargets/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Observador | control | Escucha los eventos de Moodle. |
| Almacén de asignaciones | control | Elimina las reglas de un destino. |
| Gestor de paneles | control | Elimina los paneles personales de un usuario. |
| Regla de audiencia | entidad | Las reglas que nombraban el destino. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Moodle ya elimina las preferencias de usuario de un usuario eliminado.
