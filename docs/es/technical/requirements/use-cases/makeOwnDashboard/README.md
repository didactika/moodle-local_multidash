---
id: UC-008
name: makeOwnDashboard
title: Hacer una copia personal de un panel
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Hacer una copia personal de un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Empezar un panel propio a partir de uno que la persona ya usa. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008 |
| Entidades del dominio | Dashboard, Block, Choice |

## Contexto

**Hacer mi propia copia**, en el menú de un panel del sitio, lo copia con su disposición, su diseño y sus bloques. Solo quien hace la copia la ve y la cambia.

Cómo se hace: [Hacer sus propios paneles](page:guides/your-own-dashboards).

## Precondiciones

- La persona tiene `local/multidash:manageown`.
- El panel es uno que la persona puede ver y no es **Panel de Moodle** (RN-006).

## Postcondiciones

- Éxito: la copia existe, está activada y está abierta (RN-008).
- Fallo: no se crea nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Hacer mi propia copia**. | Copia el panel y sus bloques para la persona (RN-008). |
| 2 |  | Convierte la copia en el panel en uso y la abre, indicando su nombre. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El panel ya no está disponible, o es **Panel de Moodle**. | Indica que el panel no es uno que la persona pueda ver y no copia nada. | Fin |
| A2 | 2 | La persona no puede cambiar de panel. | Abre la copia sin convertirla en el panel en uso. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
