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
entryPoints:
interface: screens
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
| Entidades del dominio | Dashboard, AudienceRule, AudienceType |

## Contexto

El diálogo **Quién puede verlo** ofrece **Todas las personas que pueden usar paneles** o **Solo las personas que elija**, con un campo por cada tipo de audiencia: roles, cohortes, personas y los que añaden otros plugins.

Cómo se hace: [Elegir quién ve un panel](page:guides/managers/choose-who-sees-it).

## Precondiciones

- El administrador tiene `local/multidash:assign`.
- El panel es del sitio y no es **Panel de Moodle** (RN-006).

## Postcondiciones

- Éxito: las reglas son las elegidas y la lista las muestra.
- Fallo: las reglas quedan como estaban.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Quién puede verlo**. | Abre el diálogo con las reglas actuales. |
| 2 | Elige a todos, o los roles, las cohortes y las personas. |  |
| 3 | Selecciona **Guardar cambios**. | Sustituye las reglas del panel (RN-003) y las muestra. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Nadie puede ver el panel y el administrador termina de editarlo. | Abre el diálogo antes de salir del modo edición, y sale cuando alguien puede verlo (RN-015). | Paso 2 |
| A2 | 3 | No se eligió nada. | No guarda ninguna regla: nadie ve el panel. | Fin |
| A3 | 2 | El administrador cierra el diálogo. | No cambia nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-015 | Mientras nadie pueda ver un panel del sitio, al salir del modo edición se pregunta primero quién puede verlo. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Todas las personas que pueden usar paneles | `AudienceRule.targettype` |
| Solo las personas que elija | `AudienceRule.targettype` |
| Roles | `AudienceRule.targetid` |
| Cohortes | `AudienceRule.targetid` |
| Personas | `AudienceRule.targetid` |
