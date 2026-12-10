---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, las cohortes y las personas eliminados
actor: System
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-012
includes:
extends:
---

# UC-012 Olvidar los roles, las cohortes y las personas eliminados

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Audiencia |
| Objetivo | Mantener limpias las audiencias y los paneles personales cuando Moodle elimina aquello a lo que apuntan. |
| Tipo | Secundario, esencial |
| Nivel | Subfunción |
| Requisito | RF-012 |
| Entidades del dominio | Audience rule, Dashboard |

## Contexto

Moodle lanza un evento cuando elimina un rol, una cohorte o un usuario. El observador del plugin quita lo que apuntaba a él.

## Precondiciones

- Moodle elimina un rol, una cohorte o un usuario.

## Postcondiciones

- Éxito: ninguna regla nombra el destino eliminado; a un usuario eliminado no le queda ningún panel personal.
- Fallo: Moodle registra el evento y no cambia nada más.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Elimina un rol, una cohorte o un usuario. | Recibe el evento. |
| 2 |  | Elimina las reglas de ese tipo que nombran el destino (RN-012). |
| 3 |  | Si es un usuario, elimina sus paneles personales con sus bloques. |

## Flujos alternativos

Ninguno.

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-012 | Cuando Moodle elimina un rol, una cohorte o un usuario, se eliminan las reglas que lo nombran; un usuario eliminado pierde además sus paneles personales. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
