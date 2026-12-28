---
id: UC-021
name: rememberChoice
title: Recordar mi elección
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
includes:
extends:
entryPoints:
interface: screens
---

# UC-021 Recordar mi elección

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/rememberChoice/README.md) | [Diseño](../../../design/use-cases/rememberChoice/README.md) | [Implementación](../../../implementation/use-cases/rememberChoice/README.md) | [Pruebas](../../../implementation/use-cases/rememberChoice/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Decidir si el panel en uso se vuelve a encontrar la próxima vez. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-002 |
| Entidades del dominio | Choice, Settings |

## Contexto

**Recordar mi elección** es una casilla del menú **Cambiar de panel**. Está activada hasta que la persona la desactiva, y solo existe cuando el sitio conserva las elecciones.

Cómo se hace: [Usar sus paneles](page:guides/use-your-dashboards).

## Precondiciones

- **Recordar el panel elegido** está activado en el sitio.
- La persona puede cambiar de panel.

## Postcondiciones

- Éxito: la elección se conserva para la próxima vez, o se olvida.
- Fallo: la casilla vuelve a como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Recordar mi elección**. | Muestra la casilla cambiada. |
| 2 |  | Conserva el panel en uso para la próxima vez (RN-002). |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La casilla estaba activada. | La desactiva y olvida el panel conservado; el de la sesión no cambia. | Fin |
| A2 | 2 | El cambio no se puede guardar, o el sitio ya no conserva las elecciones. | Devuelve la casilla a como estaba e indica el motivo. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Recordar mi elección | `Choice.remember` |
