---
title: Solución de problemas
summary: Qué revisar cuando algo no funciona como se espera.
order: 100
---

| Síntoma | Causa | Solución |
|---|---|---|
| Las personas siguen viendo el Área personal estándar | **Panel de Moodle** está por encima del panel preparado, ese panel está desactivado, no están en su audiencia o **Abrir estos paneles en lugar del estándar** está desactivado | [Ordene la lista](page:guides/managers/manage-the-list), active el panel, [elija su audiencia](page:guides/managers/choose-who-sees-it) o revise los [ajustes](page:reference/settings) |
| Alguien no ve un panel que debería | Está desactivado, o ninguno de los roles, cohortes o personas de **Quién puede verlo** le corresponde | Actívelo o cambie su audiencia. Un rol cuenta en cualquier contexto, pero solo mientras esté asignado |
| Falta **Cambiar de panel** | La persona solo ve un panel y no puede hacer los suyos, o carece de `local/multidash:switch` | Revise los [permisos](page:reference/permissions) |
| Falta **Hacer mi propia copia** | La persona carece de `local/multidash:manageown`, o está en **Panel de Moodle**, que no se puede copiar | [Permita que hagan paneles](page:guides/administrators/let-people-make-dashboards) |
| No se conserva el panel elegido | **Recordar el panel elegido** está desactivado, o la persona desmarcó **Recordar mi elección** | Active el ajuste o la casilla |
| Las secciones no se pueden plegar | **Las secciones se pueden plegar** está desactivado | Actívelo en los [ajustes](page:reference/settings) |
| Las asas de la lista están desactivadas | Hay una búsqueda o un filtro aplicado, o la lista tiene un solo panel | Borre la búsqueda y el filtro |
| **Añadir una sección** está desactivado | El panel ya tiene 12 secciones | Quite antes una sección |
| Un bloque se movió al cambiar las columnas | Los bloques de una columna que desaparece pasan a la última que queda, y los de una sección quitada a la de arriba, o a la de abajo si era la primera | Arrastre el bloque donde lo quiera |
| El cajón de bloques está vacío o no aparece | **Cajón de bloques** está desactivado en **Diseño**, por lo que sus bloques están en la primera columna | Actívelo en [Diseño](page:guides/managers/design) |
| Se rechaza una importación | El fichero no es de paneles, supera 4 MB, tiene más de 50 paneles o procede de una versión más reciente del plugin | Exporte de nuevo, divida el fichero o actualice el plugin |
| Nadie ve los paneles importados | Se importaron desactivados o sin audiencia | Actívelos y elija quién los ve |
| Un bloque perdió sus imágenes al importar | Los ficheros no viajan en el fichero de paneles | Vuelva a añadirlos |
| La página de inicio no ofrece los paneles | La opción no está elegida | Consulte [Abrir los paneles al acceder](page:guides/administrators/open-dashboards-at-login) |
