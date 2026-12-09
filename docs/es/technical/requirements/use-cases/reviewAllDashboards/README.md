---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011
includes:
extends:
---

# UC-011 Revisar todos los paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Diseño](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementación](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Auditor |
| Paquete | Administración |
| Objetivo | Ver, previsualizar y eliminar cualquier panel, incluidos los personales. |
| Tipo | Secundario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-011 |
| Entidades del dominio | Dashboard |

## Contexto

**Todos los paneles** es un informe de todos los paneles del sitio y de todos los paneles personales, con su dueño, para quien tiene `local/multidash:viewall`.

## Precondiciones

- El auditor tiene `local/multidash:viewall`.

## Postcondiciones

- Éxito: el auditor ha visto, previsualizado o eliminado los paneles.
- Fallo: no cambia nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Todos los paneles**. | Enumera todos los paneles, con recuadros por tipo, dueño, disposición, bloques, audiencia, estado y último cambio. |
| 2 | Filtra por **Del sitio** o **Personales**, o busca por nombre o dueño. | Acota la lista. |
| 3 | Selecciona **Vista previa**. | Muestra el panel con un aviso, sin cambiar la elección del auditor. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 3 | El auditor selecciona **Eliminar** y confirma. | Elimina el panel, personal o del sitio (RN-007, RN-009). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Un panel personal solo lo ve y lo cambia su dueño, y lo elimina su dueño o quien tenga `local/multidash:viewall`. |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones recordadas que apuntan a él. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
