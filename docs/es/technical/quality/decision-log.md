---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisiones e ideas descartadas

## Decisiones

| ID | Fecha | Decisión | Motivo |
| --- | --- | --- | --- |
| DEC-001 | 2026-12-08 | Los bloques de un panel son bloques de Moodle, en una página propia. | Añadir, configurar y mover bloques es lo que Moodle ya hace, con cualquier bloque instalado. |
| DEC-002 | 2026-12-08 | Una región lleva el nombre del id de su sección y de su columna. | Mover una sección no mueve sus bloques; además, Moodle solo acepta letras, dígitos, guiones y guiones bajos en el nombre. |
| DEC-003 | 2026-12-08 | Cada tipo de audiencia aporta una condición a una única consulta. | Los paneles de una persona se leen de una vez, y otros plugins pueden añadir tipos. |
| DEC-004 | 2026-12-08 | Una importación se revisa antes de crear nada. | La persona ve lo que le falta al sitio y decide qué lo sustituye. |
| DEC-005 | 2026-12-11 | La dirección de un panel no disponible lleva al actual, con un aviso. | Un marcador antiguo no termina en una página de error. |
| DEC-006 | 2026-12-14 | Quien pierde `local/multidash:manageown` deja de encontrar sus paneles personales, que se conservan. | Solo los tiene quien puede gestionarlos; vuelven con la capacidad. |
| DEC-007 | 2026-12-14 | Una columna sin bloques cede su espacio a las demás, salvo que su sección mantenga las columnas vacías. | Con las columnas vacías mantenidas, la sección se ve igual con o sin sus bloques; es una opción y de partida está desactivada. |
| DEC-008 | 2026-12-15 | Un color también puede ser personalizado, y entonces no sigue al tema. | Un color personalizado no cambia cuando cambia el tema. |
| DEC-009 | 2026-12-16 | Las listas se buscan, se filtran y se paginan en el servidor. | Siguen siendo rápidas con muchos paneles. |
| DEC-010 | 2026-12-28 | Crear, cambiar y eliminar un panel son eventos de Moodle, todos en el contexto de sistema; moverlo en su lista no lo es. | Las capacidades del plugin son de todo el sitio, y un panel sobrevive al contexto de su dueño. |

## Descartadas

| Idea | Por qué se descartó |
| --- | --- |
| Pedir de nuevo la lista al servidor tras cada cambio. | El cambio ya responde con la primera página, así que la segunda petición no aportaba nada. |
| Enviar a quien usa **Panel de Moodle** a una dirección fija de él. | La dirección se quedaba en el navegador, y un nuevo orden de los paneles no se veía hasta el siguiente inicio de sesión. |
| Ofrecer todos los colores que declara el tema. | Muchos no son de una paleta; solo se ofrecen los de una paleta. |
