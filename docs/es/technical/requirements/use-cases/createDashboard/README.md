---
id: UC-014
name: createDashboard
title: Crear un panel
actor: Editor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Crear un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/createDashboard/README.md) | [Diseño](../../../design/use-cases/createDashboard/README.md) | [Implementación](../../../implementation/use-cases/createDashboard/README.md) | [Pruebas](../../../implementation/use-cases/createDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Administración |
| Objetivo | Tener un panel nuevo, con los bloques del estándar, listo para organizarlo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003 |
| Entidades del dominio | Dashboard, Block, Choice |

## Contexto

**Nuevo panel**, en **Paneles del sitio** o en **Mis paneles**, pide un nombre y una descripción, y abre el panel nuevo en modo edición.

Cómo se hace: [Crear un panel](page:guides/managers/create-a-dashboard).

## Precondiciones

- El editor tiene `local/multidash:managesite` para un panel del sitio, o `local/multidash:manageown` y `local/multidash:view` para uno personal.

## Postcondiciones

- Éxito: el panel existe, con un texto de bienvenida y los bloques del Área personal estándar, y está abierto en modo edición.
- Fallo: no se crea nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Nuevo panel**. | Pide el nombre, la descripción y, para el sitio, el estado. |
| 2 | Los rellena y selecciona **Crear y añadir bloques**. | Crea el panel y copia los bloques del Área personal estándar. |
| 3 |  | Abre el panel en modo edición. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El nombre está vacío. | Lo pide y no crea nada. | Paso 2 |
| A2 | 2 | El editor cancela. | Vuelve a la lista. | Fin |
| A3 | 3 | El panel es personal y su dueño puede cambiar de panel. | Lo convierte en el panel en uso. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | Una disposición tiene de 1 a 12 secciones; una sección tiene de 1 a 4 columnas sobre una cuadrícula de 12, cada una de al menos 2 de ancho. Las anchuras que no cumplen esto se reparten por igual entre el mismo número de columnas. |
| RN-017 | Un panel personal está siempre activado: solo los paneles del sitio se activan y se desactivan. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
