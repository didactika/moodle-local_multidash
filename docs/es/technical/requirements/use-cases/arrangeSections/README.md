---
id: UC-005
name: arrangeSections
title: Organizar secciones y columnas
actor: Editor
package: Layout
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
---

# UC-005 Organizar secciones y columnas

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/arrangeSections/README.md) | [Diseño](../../../design/use-cases/arrangeSections/README.md) | [Implementación](../../../implementation/use-cases/arrangeSections/README.md) | [Pruebas](../../../implementation/use-cases/arrangeSections/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Disposición |
| Objetivo | Disponer los bloques de un panel en secciones y columnas. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-005 |
| Entidades del dominio | Layout, Section, Block |

## Contexto

En el modo edición cada sección tiene un asa, un menú **Columnas** y un botón para quitarla; entre las secciones está **Añadir una sección**; entre dos columnas hay una línea que se puede arrastrar. Cada cambio se guarda al momento, y los bloques siguen a las columnas.

## Precondiciones

- El editor puede cambiar el panel: `local/multidash:managesite`, si es un panel del sitio, o su dueño con `local/multidash:manageown`.
- El modo edición está activado.

## Postcondiciones

- Éxito: las secciones quedan guardadas y los bloques están donde indica la disposición.
- Fallo: la disposición queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Añadir una sección** y una división, u otra división en **Columnas**, o arrastra una línea o una sección. | Construye la nueva lista de secciones. |
| 2 |  | La guarda mediante el servicio web, que la depura (RN-004). |
| 3 |  | Mueve los bloques de las columnas y secciones que han desaparecido (RN-005). |
| 4 |  | Dibuja de nuevo las secciones, conservando el foco. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El panel ya tiene 12 secciones. | **Añadir una sección** está desactivado. | Fin |
| A2 | 1 | El editor quita una sección y confirma. | Indica adónde van sus bloques y la quita. | Paso 2 |
| A3 | 1 | El panel tiene una sola sección. | Quitar está desactivado. | Fin |
| A4 | 2 | El servidor lo rechaza. | Muestra el error y dibuja la disposición como estaba. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | Una disposición tiene de 1 a 12 secciones; una sección tiene de 1 a 4 columnas sobre una cuadrícula de 12, cada una de al menos 2 de ancho. Las anchuras que no cumplen esto se reparten por igual entre el mismo número de columnas. |
| RN-005 | Un cambio de disposición nunca elimina un bloque: los bloques de una columna que desaparece van a la última columna que queda en su sección; los de una sección que desaparece, a la primera columna de la sección de arriba o, si no la hay, de la primera sección. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
