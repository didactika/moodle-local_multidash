---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
actor: Administrator
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007
includes:
extends:
---

# UC-007 Elegir quién ve un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/chooseAudience/README.md) | [Diseño](../../../design/use-cases/chooseAudience/README.md) | [Implementación](../../../implementation/use-cases/chooseAudience/README.md) | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Audiencia |
| Objetivo | Asignar un panel del sitio a todos, a roles, a cohortes o a personas. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-007 |
| Entidades del dominio | Dashboard, Audience rule, Audience type |

## Contexto

El diálogo **Quién puede verlo** muestra un campo por cada tipo de audiencia: **Todos**, **Roles**, **Cohortes**, **Personas** y los que añaden otros plugins.

## Precondiciones

- El administrador tiene `local/multidash:assign`.
- El panel es un panel del sitio y no es **Panel de Moodle**.

## Postcondiciones

- Éxito: las reglas se sustituyen por las elegidas y la lista las muestra.
- Fallo: las reglas quedan como estaban.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Quién puede verlo** en la fila o en el modo edición. | Abre el diálogo con las reglas actuales. |
| 2 | Elige todos, roles, cohortes o personas. |  |
| 3 | Selecciona **Guardar cambios**. | Sustituye las reglas del panel. |
| 4 |  | Actualiza la fila, o sale del modo edición cuando se preguntó al salir (RN-015). |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Nadie puede ver el panel y el editor sale del modo edición. | Abre primero el diálogo (RN-015). | Paso 2 |
| A2 | 3 | No se elige nada. | No guarda ninguna regla: nadie ve el panel. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-015 | Mientras nadie pueda ver un panel del sitio, al salir del modo edición se pregunta primero quién puede verlo. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
