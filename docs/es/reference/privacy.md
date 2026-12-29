---
title: Privacidad
summary: Qué guarda el plugin sobre las personas, por qué, cuándo se elimina y qué sale del sitio.
order: 30
---

## Qué se almacena

| Dónde | Qué | Para qué |
|---|---|---|
| Tabla `local_multidash_dash` | Cada panel: nombre, descripción, dueño (vacío para el sitio), quién lo cambió por última vez, las fechas de creación y cambio, estado, orden, disposición y diseño | Mostrar y gestionar los paneles |
| Tabla `local_multidash_assign` | Quién puede ver cada panel del sitio: el tipo de audiencia y el rol, la cohorte o la persona | Decidir quién lo ve |
| Bloques de Moodle | Los bloques de cada panel, como instancias de bloque del contexto del sistema (paneles del sitio) o del contexto de usuario del dueño (paneles personales) | Dibujar el panel |
| Preferencias de usuario | `local_multidash_current` (el panel elegido), `local_multidash_remember` (**Recordar mi elección**) y `local_multidash_collapsed` (las secciones plegadas) | Conservar las elecciones de cada persona |

## El registro del sitio

Crear, cambiar y eliminar un panel, también uno propio, queda escrito en el registro de Moodle: quién lo hizo, el nombre del panel y, si es personal, su dueño. Un cambio es el de sus ajustes, su disposición, quién puede verlo o si está activado; moverlo en su lista, elegir un panel y plegar secciones no se registran. Moodle conserva estas entradas, y las elimina, igual que el resto de su registro.

## Cuándo se elimina

- Cuando se elimina un usuario, se eliminan sus paneles personales y las reglas que lo nombraban.
- Cuando se elimina un rol o una cohorte, se eliminan las reglas que los nombraban.
- Al eliminar un panel se eliminan sus bloques, su audiencia y las elecciones que apuntaban a él.
- Al desinstalar el plugin se eliminan sus paneles, bloques, audiencias y preferencias.

## Solicitudes sobre datos personales

El plugin implementa la API de privacidad de Moodle. Una exportación contiene los paneles propios de la persona, los paneles que se le asignaron por su nombre, los paneles del sitio que cambió por última vez y sus preferencias. Un borrado quita sus paneles personales y las reglas que la nombraban, y la olvida como última persona que editó un panel del sitio.

## Qué sale del sitio

Nada: el plugin no envía datos a otros servicios. Un fichero de exportación, que descarga una persona con permiso, contiene nombres y descripciones de paneles, ajustes de bloques y, en los paneles del sitio, los roles y cohortes de la audiencia y el nombre de usuario y el nombre completo de cada persona a la que se asigna un panel por su nombre. Se pide confirmación antes de descargar un fichero con datos de personas.

## Notificaciones

Cuando alguien elimina el panel personal de otra persona y pide avisarla, la mensajería de Moodle envía al dueño una notificación que nombra el panel y a quien lo eliminó. El registro del sitio anota si se envió.
