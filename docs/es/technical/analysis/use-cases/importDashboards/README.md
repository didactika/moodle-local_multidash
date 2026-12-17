---
id: UC-010
name: importDashboards
title: Importar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Importar paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/importDashboards/README.md) | [Implementación](../../../implementation/use-cases/importDashboards/README.md) | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/importDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Diálogo de importación | frontera | Los tres pasos. |
| Formulario de importación | control | Recibe el fichero en un área de borrador. |
| Importador | control | Comprueba, planifica y crea. |
| Tipos de audiencia | control | Buscan destinos y ofrecen sustituciones. |
| Gestor de paneles | control | Crea paneles y bloques. |
| Fichero de intercambio | entidad | El fichero leído. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La revisión solo lee: todo se crea en una sola transacción una vez que el administrador lo confirma.
