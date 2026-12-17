---
title: Solución de problemas
summary: Qué comprobar cuando algo no funciona como se espera.
order: 100
---

| Problema | Causa posible |
|---|---|
| Las personas siguen viendo el Área personal estándar | **Panel de Moodle** está por encima del panel preparado para ellas en **Paneles del sitio**, el panel está desactivado, no están en su audiencia, o **Abrir estos paneles en lugar del estándar** está desactivado |
| Alguien no ve un panel que debería ver | El panel está desactivado, o ninguno de los roles, cohortes o personas de **Quién puede verlo** coincide con esa persona. Un rol cuenta en cualquier contexto, pero solo mientras esté asignado |
| Falta **Cambiar de panel** | La persona solo puede ver un panel, o le falta `local/multidash:switch` |
| Falta **Hacer mi propia copia** | A la persona le falta `local/multidash:manageown`, o está en **Panel de Moodle**, que no se puede copiar |
| No se conserva el panel elegido | **Recordar el panel elegido** está desactivado, o la persona desactivó **Recordar mi elección** |
| Las secciones no se pueden plegar | **Las secciones se pueden plegar** está desactivado |
| Las asas de la lista están desactivadas | Hay una búsqueda o un filtro aplicados, o la lista tiene un solo panel |
| **Añadir una sección** está desactivado | El panel ya tiene 12 secciones |
| Un bloque desapareció después de cambiar las columnas | Se ha movido: los bloques de una columna que desaparece van a la última columna que queda en la sección, y los de una sección quitada, a la sección de arriba, o a la de abajo cuando era la primera |
| El cajón de bloques está vacío o no aparece | **Cajón de bloques** está desactivado en **Diseño**; sus bloques se muestran en la primera columna |
| Se rechaza una importación | El fichero no es un fichero de paneles, ocupa más de 4 MB, contiene más de 50 paneles o se exportó con una versión más reciente del plugin |
| Nadie ve los paneles importados | Se importaron desactivados o sin audiencia. Actívelos y elija quién puede verlos |
| Un bloque perdió sus imágenes tras una importación | Los ficheros no viajan en el fichero de paneles; vuelva a añadirlos |
| La página de inicio no ofrece los paneles | Elija **Paneles (el que usa cada persona)** en **Administración del sitio > Apariencia > Navegación > Página de inicio para los usuarios** |
