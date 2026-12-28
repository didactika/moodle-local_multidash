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
entryPoints:
interface: screens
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
| Entidades del dominio | Dashboard, Layout, Section, Block |

## Contexto

En el modo edición cada sección tiene un asa, un menú **Columnas** y un botón para quitarla. Entre dos secciones está **Añadir una sección** y, entre dos columnas, una línea que se arrastra. Cada cambio se guarda al momento, y los bloques siguen a las columnas.

Cómo se hace: [Organizar secciones y columnas](page:guides/managers/arrange-sections).

## Precondiciones

- El editor puede cambiar el panel.
- El modo edición está activado.

## Postcondiciones

- Éxito: las secciones quedan guardadas y los bloques están donde indica la disposición.
- Fallo: la disposición queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Añade una sección, elige otras columnas, o arrastra una línea o una sección. | Muestra el cambio en el panel. |
| 2 |  | Corrige las secciones (RN-004) y las guarda. |
| 3 |  | Mueve los bloques de las columnas y secciones que han desaparecido (RN-005). |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El panel ya tiene 12 secciones. | Desactiva **Añadir una sección**. | Fin |
| A2 | 1 | El editor quita una sección. | Indica adónde van sus bloques y pide confirmación cuando tiene alguno; después la quita. | Paso 2 |
| A3 | 1 | El panel tiene una sola sección. | Desactiva el botón para quitarla. | Fin |
| A4 | 2 | El cambio no se puede guardar. | Lo indica y muestra la disposición como estaba. | Paso 1 |
| A5 | 1 | El editor usa las flechas sobre el asa de una sección o sobre la línea entre dos columnas. | Mueve la sección un lugar o la línea una unidad de la cuadrícula. | Paso 2 |
| A6 | 1 | El editor activa o desactiva **Mantener columnas vacías**. | Conserva el espacio de las columnas vacías o lo reparte entre las demás. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | Una disposición tiene de 1 a 12 secciones; una sección tiene de 1 a 4 columnas sobre una cuadrícula de 12, cada una de al menos 2 de ancho. Las anchuras que no cumplen esto se reparten por igual entre el mismo número de columnas. |
| RN-005 | Un cambio de disposición nunca elimina un bloque: los bloques de una columna que desaparece van a la última columna que queda en su sección; los de una sección que desaparece, a la primera columna de la sección de arriba o, si no la hay, de la primera sección. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
