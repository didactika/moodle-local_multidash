---
id: UC-006
name: designDashboard
title: Diseñar un panel
actor: Editor
package: Layout
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
entryPoints:
interface: screens
---

# UC-006 Diseñar un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/designDashboard/README.md) | [Diseño](../../../design/use-cases/designDashboard/README.md) | [Implementación](../../../implementation/use-cases/designDashboard/README.md) | [Pruebas](../../../implementation/use-cases/designDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Disposición |
| Objetivo | Elegir el título, la anchura de la página, el cajón de bloques, el marco, el espaciado y el color de un panel. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-006 |
| Entidades del dominio | Dashboard, Design, Layout |

## Contexto

En el modo edición, **Diseño** abre un panel al lado de la página. La mayoría de las opciones se ven en el panel a medida que se eligen; no se guarda nada hasta **Guardar cambios**.

Cómo se hace: [Diseñar un panel](page:guides/managers/design).

## Precondiciones

- El editor puede cambiar el panel.
- El modo edición está activado.

## Postcondiciones

- Éxito: el diseño queda guardado y el panel se dibuja con él.
- Fallo: el panel conserva su diseño.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Diseño**. | Abre el panel lateral con el diseño actual. |
| 2 | Cambia las opciones. | Muestra cada cambio en el panel, o indica que se verá al guardar. |
| 3 | Selecciona **Guardar cambios**. | Comprueba y guarda el diseño (RN-014), y cierra el panel lateral. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El editor selecciona **Color personalizado**. | Abre el selector de color del navegador y muestra el color elegido. | Paso 2 |
| A2 | 2 | El editor selecciona **Cancelar**. | Muestra el panel como estaba. | Fin |
| A3 | 3 | El cambio no se puede guardar. | Lo indica y deja abierto el panel lateral. | Paso 2 |
| A4 | 3 | Cambió el título o el cajón de bloques. | Vuelve a cargar la página. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-014 | Un color es uno de los seis colores con nombre o una propiedad personalizada del tema, escrita `var:--name`, que siguen al tema, o un color personalizado, escrito `#rrggbb`, que se mantiene igual. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Página | `Layout.width` |
| Cajón de bloques | `Layout.drawer` |
| Mostrar el nombre como título de la página | `Design.showtitle` |
| Mostrar la descripción | `Design.showdescription` |
| Bloques | `Design.surface` |
| Espacio entre bloques | `Design.density` |
| Color | `Design.accent` |
