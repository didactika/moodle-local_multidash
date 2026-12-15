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
| Entidades del dominio | Dashboard, Design |

## Contexto

En el modo edición, **Diseño** abre un panel lateral en la página; en una pantalla ancha la página le deja sitio, como a los cajones de Moodle. El panel muestra la mayoría de las opciones a medida que se eligen; no se guarda nada hasta **Guardar cambios**.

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
| 2 | Cambia el título, la descripción, la anchura de la página, el cajón de bloques, el marco de los bloques, el espaciado o el color. | Muestra el cambio en el panel, o indica que se verá una vez guardado. |
| 3 | Selecciona **Guardar cambios**. | Guarda el diseño mediante el servicio web (RN-014). |
| 4 |  | Cierra el panel lateral; recarga la página si cambiaron el cajón o el título. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El editor selecciona **Color personalizado**. | Abre el selector de color del navegador y muestra el color elegido. | Paso 2 |
| A2 | 3 | El editor selecciona **Cancelar**. | Deja el panel como estaba. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-014 | Un color es uno de los seis colores con nombre o una propiedad personalizada del tema, escrita `var:--name`, que siguen al tema, o un color personalizado, escrito `#rrggbb`, que se mantiene igual. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
