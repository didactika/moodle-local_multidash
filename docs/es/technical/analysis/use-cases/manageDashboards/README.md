---
id: UC-003
name: manageDashboards
title: Crear, cambiar y eliminar un panel del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Crear, cambiar y eliminar un panel del sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/manageDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/manageDashboards/README.md) | [Implementación](../../../implementation/use-cases/manageDashboards/README.md) | [Pruebas](../../../implementation/use-cases/manageDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/manageDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Formulario del panel | frontera | Pide el nombre, la descripción y el estado. |
| Lista de paneles | frontera | Muestra cada panel con sus acciones. |
| Gestor de paneles | control | Crea, cambia, duplica y elimina paneles, con sus bloques. |
| Páginas de bloques | control | Copia, mueve y elimina los bloques de un panel. |
| Panel | entidad | Nombre, descripción, estado, disposición y diseño. |
| Bloque | entidad | Un bloque de Moodle colocado en el panel. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los bloques de un panel son instancias de bloque de Moodle en el tipo de página `my-index` con la subpágina `mdash-<id>`, de modo que la API de bloques de Moodle los edita como de costumbre.
