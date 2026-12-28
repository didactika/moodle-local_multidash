---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, cohortes y personas eliminados
actor: System
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-012
includes:
extends:
entryPoints:
interface: api
---

# UC-012 Olvidar los roles, cohortes y personas eliminados

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Audiencia |
| Objetivo | No conservar reglas ni paneles personales de algo o alguien que ya no existe. |
| Tipo | Secundario, esencial |
| Nivel | Subfunción |
| Requisito | RF-012 |
| Entidades del dominio | AudienceRule, Dashboard, Choice |

## Contexto

Moodle anuncia que se eliminó un rol, una cohorte o una persona. El plugin quita lo que apuntaba a ello, sin que nadie lo pida.

## Precondiciones

- Moodle eliminó un rol, una cohorte o una persona.

## Postcondiciones

- Éxito: ninguna regla nombra lo eliminado.
- Fallo: las reglas que queden no las cumple nadie (RN-003).

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Anuncia que se eliminó algo. | Elimina las reglas que lo nombran (RN-012). |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Se eliminó una persona. | Elimina además sus paneles personales y las elecciones que apuntaban a ellos (RN-009). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones que apuntan a él. |
| RN-012 | Cuando Moodle elimina un rol, una cohorte o un usuario, se eliminan las reglas que lo nombran; un usuario eliminado pierde además sus paneles personales. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
