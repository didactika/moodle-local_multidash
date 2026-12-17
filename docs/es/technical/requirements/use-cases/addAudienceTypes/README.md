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
| Objetivo | Permitir que otro plugin ofrezca su propio tipo de audiencia. |
| Tipo | Secundario, real |
| Nivel | Subfunción |
| Requisito | RF-013 |
| Entidades del dominio | Audience type, Audience rule |

## Contexto

Otro plugin registra un callback para el gancho `\local_multidash\hook\audience_types` y añade una subclase de `audience_type`. El nuevo tipo aparece en **Quién puede verlo**, en las listas y en los ficheros.

## Precondiciones

- El otro plugin está instalado y su callback está registrado en `db/hooks.php`.

## Postcondiciones

- Éxito: el tipo se ofrece en todos los lugares donde se ofrecen los tipos del núcleo.
- Fallo: el tipo se omite y un mensaje de depuración indica por qué.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Registra un callback para el gancho. |  |
| 2 |  | Lanza el gancho la primera vez que se necesitan los tipos. |
| 3 | Añade su tipo con `add()`. | Comprueba su nombre (RN-013) y lo conserva después de los tipos del núcleo. |
| 4 |  | Lo usa en el diálogo, el resolvedor, las listas, la exportación y la importación. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 3 | El nombre no es válido o ya está ocupado. | Omite el tipo con un mensaje de depuración. | Fin |
| A2 | 4 | Más adelante se desinstala el plugin. | Conserva sus reglas, que no cumple nadie (RN-003). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-013 | Un tipo de audiencia tiene un nombre único de letras minúsculas, dígitos y guiones bajos, de 40 caracteres como máximo; un tipo con un nombre no válido o ya ocupado se omite. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
