---
id: UC-002
name: switchDashboard
title: Cambiar de panel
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

# UC-002 Cambiar de panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/switchDashboard/README.md) | [Diseño](../../../design/use-cases/switchDashboard/README.md) | [Implementación](../../../implementation/use-cases/switchDashboard/README.md) | [Pruebas](../../../implementation/use-cases/switchDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Pasar del panel en uso a otro que la persona puede ver. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-002 |
| Entidades del dominio | Dashboard, Choice |

## Contexto

El menú **Cambiar de panel** enumera los paneles de la persona, los **Del sitio** y los **Míos**. El que selecciona es el que encuentra mientras dura su sesión, y también la próxima vez cuando su elección se conserva (UC-021).

Cómo se hace: [Usar sus paneles](page:guides/use-your-dashboards).

## Precondiciones

- La persona tiene `local/multidash:switch`.
- La persona puede ver más de un panel.

## Postcondiciones

- Éxito: el panel elegido está abierto y es el que está en uso.
- Fallo: el panel en uso no cambia.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Cambiar de panel**. | Muestra los paneles de la persona, con el que está en uso marcado. |
| 2 | Selecciona un panel. | Guarda la elección en la sesión, y para más adelante cuando las elecciones se conservan (RN-002). |
| 3 |  | Abre el panel. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | La persona selecciona **Panel de Moodle**. | Guarda la elección y abre el Área personal estándar. | Fin |
| A2 | 2 | El panel ya no está disponible para la persona. | Abre el panel que la persona debe encontrar, con un aviso. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles mientras pueda gestionarlos: primero los del sitio, en el orden de la lista, y después los suyos. |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
