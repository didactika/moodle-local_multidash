---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

## Propósito

Moodle ofrece a todos la misma Área personal. Multiple dashboards permite que un sitio prepare varios paneles de bloques, cada uno dispuesto en secciones y columnas y con su propio diseño, que asigne cada uno a las personas a las que va dirigido, y que las personas cambien entre ellos o se hagan los suyos. Este modelo nombra los conceptos que hay detrás.

## Jerarquía de entidades

La posición vertical de una entidad expresa su importancia para el objetivo del proyecto. No es herencia ni composición UML.

| Nivel | Significado | Entidades | Por qué están aquí |
| --- | --- | --- | --- |
| 1 | Núcleo: el proyecto no puede existir sin ellas | Dashboard | El plugin existe para conservar varios paneles. |
| 2 | Estructurales: dependen directamente del núcleo | Layout, Audience rule, Block | Un panel se dispone, se asigna a personas y se llena de bloques. |
| 3 | Detalle: cualifican o especializan el nivel 2 | Section, Design, Audience type, Choice | Dividen la disposición, dan estilo a la página, definen a quién incluye una regla y conservan lo que eligió cada persona. |
| 4 | Soporte: catálogos, auditoría, configuración | Exchange file, Settings | Llevan paneles entre sitios y fijan el comportamiento del sitio. |

## Diagramas

![Modelo de dominio](./domain-model.svg)

## Diccionario de entidades

| Entidad | Nivel | Definición | Atributos clave | Atributos omitidos y motivo |
| --- | --- | --- | --- | --- |
| Dashboard | 1 | Una página de bloques con un nombre, una descripción, un estado y un orden. Es del sitio (sin dueño), personal (con dueño) o **Panel de Moodle**, el estándar. | `name`, `ownerid`, `standard`, `enabled`, `sortorder` | El resto están en el [modelo de datos](../design/data-model/data-model.svg). |
| Layout | 2 | Las secciones de un panel, la anchura de su página y si conserva el cajón de bloques. | `sections`, `width`, `drawer` | Se guarda en el panel. |
| Audience rule | 2 | Un tipo de audiencia y un destino (un rol, una cohorte, una persona, o ninguno para todos) que puede ver un panel del sitio. | `targettype`, `targetid` |  |
| Block | 2 | Un bloque de Moodle colocado en una columna o en el cajón de un panel. | región `md-<section>-<column>` o `side-pre`, peso | Es una instancia de bloque de Moodle. |
| Section | 3 | Una fila del panel dividida en 1 a 4 columnas sobre una cuadrícula de 12. | `id`, `widths` | Es un valor dentro de la disposición. |
| Design | 3 | Título y descripción mostrados o no, marco de los bloques, espacio entre ellos y color. | `showtitle`, `showdescription`, `surface`, `density`, `accent` | Se guarda en el panel. |
| Audience type | 3 | Un tipo de audiencia: todos, rol, cohorte, usuario o uno añadido por otro plugin. Indica a quién incluye y cómo viaja un destino entre sitios. | nombre | Es una clase, no una tabla. |
| Choice | 3 | El panel que eligió una persona, en la sesión y, cuando se recuerda, en sus preferencias; y las secciones que plegó. | `local_multidash_current`, `local_multidash_remember`, `local_multidash_collapsed` | Son preferencias de usuario de Moodle. |
| Exchange file | 4 | Un fichero JSON que lleva paneles, sus bloques y su audiencia entre sitios. | `format`, `version`, `dashboards` | No se almacena. |
| Settings | 4 | Si los paneles sustituyen al estándar, si se recuerdan las elecciones y si las secciones se pliegan. | `replacedashboard`, `remembercurrent`, `collapsiblesections` | Son ajustes de plugin de Moodle. |

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles: primero los del sitio, en el orden de la lista, y después los suyos. | Dashboard, Audience rule | `resolver::available` |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. | Dashboard, Choice | `resolver::current` |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. | Audience rule, Audience type | `audience_type::match_sql`, `resolver::available` |
| RN-004 | Una disposición tiene de 1 a 12 secciones; una sección tiene de 1 a 4 columnas sobre una cuadrícula de 12, cada una de al menos 2 de ancho. Las anchuras que no cumplen esto se reparten por igual entre el mismo número de columnas. | Layout, Section | `section::from_data`, `layout::from_data` |
| RN-005 | Un cambio de disposición nunca elimina un bloque: los bloques de una columna que desaparece van a la última columna que queda en su sección; los de una sección que desaparece, a la primera columna de la sección de arriba o, si no la hay, de la primera sección. | Layout, Block | `layout::relocations`, `block_pages::relocate` |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. | Dashboard | `access::can_edit`, `manager::delete`, `manager::duplicate` |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. | Dashboard | `access::can_edit`, `access::can_delete` |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. | Dashboard | `manager::duplicate` |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones recordadas que apuntan a él. | Dashboard, Block, Audience rule, Choice | `manager::delete` |
| RN-010 | Un fichero de importación contiene de 1 a 50 paneles, hasta 4 MB y 100 bloques por panel, y una versión de formato que no es más reciente que el plugin. No se crea nada antes de la revisión. | Exchange file | `importer::__construct`, `importer::import` |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se omite. | Exchange file, Audience rule | `audience_type::find_target`, `importer::import` |
| RN-012 | Cuando Moodle elimina un rol, una cohorte o un usuario, se eliminan las reglas que lo nombran; un usuario eliminado pierde además sus paneles personales. | Audience rule, Dashboard | `observer` |
| RN-013 | Un tipo de audiencia tiene un nombre único de letras minúsculas, dígitos y guiones bajos, de 40 caracteres como máximo; un tipo con un nombre no válido o ya ocupado se omite. | Audience type | `audience_types::add` |
| RN-014 | Un color es uno de los seis colores con nombre o una propiedad personalizada del tema, escrita `var:--name`, que siguen al tema, o un color personalizado, escrito `#rrggbb`, que se mantiene igual. | Design | `style::clean`, `style::colour` |
| RN-015 | Mientras nadie pueda ver un panel del sitio, al salir del modo edición se pregunta primero quién puede verlo. | Dashboard, Audience rule | `view_page::actions`, `edit/index.js` |
| RN-016 | Con el ajuste activado, abrir `/my/` lleva a una persona al panel que debe encontrar, salvo que sea **Panel de Moodle** o que la petición edite, restablezca o fije el Área personal estándar. | Dashboard, Choice | `hook_callbacks::after_config` |

## Ciclos de vida

Los diagramas de estados están en [entity-states](./entity-states/entity-states.svg).
