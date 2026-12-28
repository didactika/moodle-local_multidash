---
id: UC-022
name: foldSection
title: Plegar una sección
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015
includes:
extends: openDashboard
entryPoints:
interface: screens
---

# UC-022 Plegar una sección

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/foldSection/README.md) | [Diseño](../../../design/use-cases/foldSection/README.md) | [Implementación](../../../implementation/use-cases/foldSection/README.md) | [Pruebas](../../../implementation/use-cases/foldSection/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Ocultar la parte de un panel que no se necesita ahora. |
| Tipo | Secundario, esencial |
| Nivel | Subfunción |
| Requisito | RF-015 |
| Entidades del dominio | Section, Choice |

## Contexto

Cuando el sitio lo permite, cada sección de un panel abierto tiene una línea que la pliega. Cada sección queda como la dejó la persona, en cada panel.

Cómo se hace: [Usar sus paneles](page:guides/use-your-dashboards).

## Precondiciones

- **Las secciones se pueden plegar** está activado en el sitio.
- El panel está abierto y el modo edición, desactivado.

## Postcondiciones

- Éxito: la sección está plegada y sigue así la próxima vez.
- Fallo: la sección se pliega y se avisa a la persona; la próxima vez está como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona la línea de una sección. | Oculta sus bloques y deja la línea. |
| 2 |  | Guarda la sección como plegada para la persona. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La sección estaba plegada. | Muestra sus bloques y olvida que estaba plegada. | Fin |
| A2 | 2 | La sección no se puede guardar. | Avisa a la persona; la sección queda como la dejó. | Fin |

## Reglas de negocio

Ninguna: lo que se pliega es solo una preferencia de la persona.

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
