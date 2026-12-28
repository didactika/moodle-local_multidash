---
id: UC-013
name: addAudienceTypes
title: Añadir tipos de audiencia
actor: Integration
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-013
includes:
extends:
entryPoints:
interface: api
---

# UC-013 Añadir tipos de audiencia

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/addAudienceTypes/README.md) | [Diseño](../../../design/use-cases/addAudienceTypes/README.md) | [Implementación](../../../implementation/use-cases/addAudienceTypes/README.md) | [Pruebas](../../../implementation/use-cases/addAudienceTypes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Integración |
| Paquete | Audiencia |
| Objetivo | Permitir que otro plugin asigne paneles a las personas según su propio criterio. |
| Tipo | Secundario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-013 |
| Entidades del dominio | AudienceType |

## Contexto

Cuando el plugin reúne los tipos de audiencia, pide los suyos a los demás plugins. Cada uno indica a quién incluye, cómo se eligen sus destinos y cómo viajan a otro sitio.

Cómo se hace: [Añadir tipos de audiencia](page:guides/developers/add-kinds-of-audience).

## Precondiciones

- El otro plugin está instalado.

## Postcondiciones

- Éxito: el tipo se ofrece en **Quién puede verlo** y sus reglas incluyen a personas.
- Fallo: el tipo se deja fuera y los demás siguen funcionando.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Entrega su tipo de audiencia. | Comprueba su nombre (RN-013) y lo añade a los demás. |
| 2 |  | Lo usa para elegir, comprobar y exportar la audiencia. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El nombre no es válido o ya está ocupado. | Deja fuera el tipo, y avisa al desarrollador cuando el nombre no es válido. | Fin |
| A2 | 2 | El otro plugin se desinstaló. | Conserva sus reglas, que no las cumple nadie (RN-003). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-013 | Un tipo de audiencia tiene un nombre único de letras minúsculas, dígitos y guiones bajos, de 40 caracteres como máximo; un tipo con un nombre no válido o ya ocupado se deja fuera. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
