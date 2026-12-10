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
| Objetivo | Abrir otro de los paneles que uno puede ver y conservar la elección. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-002 |
| Entidades del dominio | Dashboard, Choice |

## Contexto

Una persona que puede ver varios paneles abre **Cambiar de panel** en el panel y elige otro. La elección se mantiene durante la sesión y, cuando el sitio y la persona lo permiten, en las sesiones siguientes.

## Precondiciones

- La persona tiene `local/multidash:view` y `local/multidash:switch`.
- La persona puede ver más de un panel.

## Postcondiciones

- Éxito: se muestra el panel elegido y se conserva como el actual.
- Fallo: el panel actual no cambia.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Cambiar de panel**. | Enumera los paneles que la persona puede ver y marca el actual. |
| 2 | Elige un panel. | Comprueba que la persona puede verlo y lo conserva como la elección de la sesión. |
| 3 |  | Lo guarda en las preferencias de la persona cuando el sitio y la persona recuerdan la elección (RN-002). |
| 4 |  | Dibuja el panel elegido. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El panel ya no está disponible para la persona. | Vuelve al panel actual, con un aviso de que el panel no existe o no es uno de los que puede ver. | Fin |
| A2 | 1 | La persona desactiva o activa **Abrirlo la próxima vez**. | Guarda la preferencia sin salir de la página, y el menú sigue abierto. Si queda desactivada, olvida la elección recordada; si queda activada, recuerda el panel en uso. | Paso 1 |
| A3 | 1 | La persona elige **Panel de Moodle**. | Muestra el Área personal estándar de Moodle, con el menú. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles: primero los del sitio, en el orden de la lista, y después los suyos. |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
