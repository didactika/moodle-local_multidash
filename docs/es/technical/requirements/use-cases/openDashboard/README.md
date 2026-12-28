---
id: UC-001
name: openDashboard
title: Abrir el panel
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-001 Abrir el panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openDashboard/README.md) | [Diseño](../../../design/use-cases/openDashboard/README.md) | [Implementación](../../../implementation/use-cases/openDashboard/README.md) | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Encontrar el panel pensado para uno mismo al abrir el Área personal. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-001, RF-014 |
| Entidades del dominio | Dashboard, Layout, AudienceRule, Choice, Settings |

## Contexto

Una persona con sesión iniciada abre el **Área personal**, o la página de inicio del sitio la lleva a ella. El plugin decide cuál de los paneles que puede ver es el suyo y lo dibuja con sus secciones, columnas, bloques y diseño.

Cómo se hace: [Usar sus paneles](page:guides/use-your-dashboards).

## Precondiciones

- La persona ha iniciado sesión y no es invitada.
- La persona tiene `local/multidash:view`.

## Postcondiciones

- Éxito: la persona ve su panel, con **Cambiar de panel** cuando hay algo que elegir o que hacer.
- Fallo: la persona ve el Área personal estándar de Moodle.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre el **Área personal**. | Encuentra los paneles que la persona puede ver (RN-001, RN-003) y el que debe encontrar (RN-002). |
| 2 |  | Lleva a la persona a ese panel cuando no es **Panel de Moodle** (RN-016). |
| 3 |  | Dibuja el título, la descripción, las secciones, los bloques y el menú **Cambiar de panel**. |
| 4 | Usa los bloques. |  |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no puede ver ningún panel, o el que debe encontrar es **Panel de Moodle**. | Deja el Área personal estándar, con el menú cuando **Panel de Moodle** está disponible. | Fin |
| A2 | 2 | **Abrir estos paneles en lugar del estándar** está desactivado. | Deja el Área personal estándar; a los paneles se llega por su propia dirección o como página de inicio. | Fin |
| A3 | 3 | **Las secciones se pueden plegar** está activado. | Dibuja en cada sección la línea que la pliega, plegada como la dejó la persona (UC-022). | Paso 4 |
| A4 | 1 | La dirección nombra un panel que no existe o que la persona no puede ver. | Lleva a la persona al panel que debe encontrar, con un aviso. | Paso 3 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles mientras pueda gestionarlos: primero los del sitio, en el orden de la lista, y después los suyos. |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. |
| RN-016 | Con el ajuste activado, abrir `/my/` lleva a una persona al panel que debe encontrar, salvo que sea **Panel de Moodle** o que la petición edite, restablezca o fije el Área personal estándar. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
