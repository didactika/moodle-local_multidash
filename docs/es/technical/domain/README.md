---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

## Propósito

Moodle da a todos la misma Área personal. Varios paneles permite que un sitio prepare varios paneles de bloques, cada uno dispuesto en secciones y columnas y con su propio diseño, asigne cada uno a las personas a las que va dirigido, y deje que estas cambien entre ellos o hagan los suyos. Este modelo nombra los conceptos que hay detrás; las palabras están en el [glosario](./glossary.md).

## Jerarquía de entidades

La posición vertical de una entidad expresa su importancia para el objetivo del proyecto. No es herencia ni composición UML.

| Nivel | Significado | Entidades | Por qué están aquí |
| --- | --- | --- | --- |
| 1 | Núcleo: el proyecto no puede existir sin ellas | Dashboard | El plugin existe para tener varios paneles. |
| 2 | Estructurales: dependen directamente del núcleo | Layout, AudienceRule, Block | Un panel se dispone, se asigna a personas y se llena de bloques. |
| 3 | Detalle: cualifican o especializan el nivel 2 | Section, Design, AudienceType, Choice | Dividen la disposición, dan estilo a la página, indican a quién incluye una regla y conservan lo que eligió cada persona. |
| 4 | Soporte: catálogos, auditoría, configuración | ExchangeFile, Settings | Llevan paneles entre sitios y fijan lo que permite el sitio. |

## Diagramas

![Modelo de dominio](./domain-model.svg)

![Modelo de dominio simplificado](./domain-model-simple.svg)

## Diccionario de entidades

| Entidad | Nivel | Definición | Atributos clave | Atributos omitidos y motivo |
| --- | --- | --- | --- | --- |
| Dashboard | 1 | Una página de bloques con un nombre, una descripción, un estado y un orden. Es del sitio (sin dueño), personal (con dueño) o **Panel de Moodle**, el estándar. | `name`, `description`, `descriptionformat`, `ownerid`, `standard`, `enabled`, `sortorder` | Fechas y último editor: en el [modelo de datos](../design/data-model/data-model.svg). |
| Layout | 2 | Las secciones de un panel, la anchura de su página y si conserva el cajón de bloques. | `width`, `drawer` | Ninguno; se guarda con el panel. |
| AudienceRule | 2 | Un tipo de audiencia y un destino (un rol, una cohorte, una persona, o ninguno para todos) que puede ver un panel del sitio. | `targettype`, `targetid` | Fecha de creación: solo como registro. |
| Block | 2 | Un bloque de Moodle colocado en una columna o en el cajón de bloques de un panel. | `region`, `weight` | Su configuración: pertenece a cada tipo de bloque. |
| Section | 3 | Una fila de un panel dividida en 1 a 4 columnas sobre una cuadrícula de 12. | `id`, `widths`, `keepgaps` | Ninguno. |
| Design | 3 | Si se muestran el título y la descripción, el marco de los bloques, el espacio entre ellos y el color. | `showtitle`, `showdescription`, `surface`, `density`, `accent` | Ninguno; se guarda con el panel. |
| AudienceType | 3 | Un tipo de audiencia: todos, rol, cohorte, persona o uno añadido por otro plugin. Indica a quién incluye y cómo viaja un destino a otro sitio. | `name` | Nombre visible y descripción: textos de la interfaz. |
| Choice | 3 | Lo que eligió una persona: el panel en uso, si se conserva para la próxima vez y las secciones que plegó. | `current`, `remember`, `collapsed` | Ninguno. |
| ExchangeFile | 4 | El fichero que lleva paneles, sus bloques y su audiencia entre sitios. | `format`, `version`, `dashboards` | Su contenido completo: en [el formato del fichero](page:reference/file-format). |
| Settings | 4 | Si los paneles se abren en lugar del estándar, si las elecciones se conservan y si las secciones se pueden plegar. | `replacedashboard`, `remembercurrent`, `collapsiblesections` | Ninguno. |

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles mientras pueda gestionarlos: primero los del sitio, en el orden de la lista, y después los suyos. | Dashboard, AudienceRule | `classes/audience/resolver.php:56` |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. | Dashboard, Choice | `classes/audience/resolver.php:125` |
| RN-003 | Una persona pertenece a una audiencia cuando cumple cualquiera de sus reglas. Un rol cuenta dondequiera que esté asignado: sistema, categoría o curso. Una regla de un tipo que ningún plugin ofrece no la cumple nadie. | AudienceRule, AudienceType | `classes/audience/type/role.php:97`, `classes/audience/resolver.php:56` |
| RN-004 | Una disposición tiene de 1 a 12 secciones; una sección tiene de 1 a 4 columnas sobre una cuadrícula de 12, cada una de al menos 2 de ancho. Las anchuras que no cumplen esto se reparten por igual entre el mismo número de columnas. | Layout, Section | `classes/dashboard/section.php:118`, `classes/dashboard/layout.php:32` |
| RN-005 | Un cambio de disposición nunca elimina un bloque: los bloques de una columna que desaparece van a la última columna que queda en su sección; los de una sección que desaparece, a la primera columna de la sección de arriba o, si no la hay, de la primera sección. | Layout, Block | `classes/dashboard/layout.php:209`, `classes/dashboard/block_pages.php:212` |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. | Dashboard | `classes/access.php:223`, `classes/dashboard/manager.php:211`, `classes/dashboard/manager.php:178` |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. | Dashboard | `classes/access.php:223`, `classes/access.php:118` |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. | Dashboard | `classes/dashboard/manager.php:178` |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones que apuntan a él. | Dashboard, Block, AudienceRule, Choice | `classes/dashboard/manager.php:211` |
| RN-010 | Un fichero de importación contiene de 1 a 50 paneles, hasta 4 MB, y una versión de formato que no es más reciente que el plugin; de cada panel se leen los 100 primeros bloques. No se crea nada antes de la revisión. Un valor del fichero de un tipo erróneo toma su valor por defecto. | ExchangeFile | `classes/exchange/importer.php:46`, `classes/exchange/importer.php:49`, `classes/exchange/importer.php:52`, `classes/exchange/importer.php:383` |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se deja fuera. Un destino encontrado se muestra con el nombre que tiene en este sitio. | ExchangeFile, AudienceRule | `classes/audience/type/role.php:121`, `classes/audience/type/cohort.php:131`, `classes/audience/type/user.php:126`, `classes/exchange/importer.php:186` |
| RN-012 | Cuando Moodle elimina un rol, una cohorte o un usuario, se eliminan las reglas que lo nombran; un usuario eliminado pierde además sus paneles personales. | AudienceRule, Dashboard | `classes/observer.php:54` |
| RN-013 | Un tipo de audiencia tiene un nombre único de letras minúsculas, dígitos y guiones bajos, de 40 caracteres como máximo; un tipo con un nombre no válido o ya ocupado se deja fuera. | AudienceType | `classes/hook/audience_types.php:40` |
| RN-014 | Un color es uno de los seis colores con nombre o una propiedad personalizada del tema, escrita `var:--name`, que siguen al tema, o un color personalizado, escrito `#rrggbb`, que se mantiene igual. | Design | `classes/dashboard/style.php:50`, `classes/dashboard/style.php:79` |
| RN-015 | Mientras nadie pueda ver un panel del sitio, al salir del modo edición se pregunta primero quién puede verlo. | Dashboard, AudienceRule | `classes/output/view_page.php:331` |
| RN-016 | Con el ajuste activado, abrir `/my/` lleva a una persona al panel que debe encontrar, salvo que sea **Panel de Moodle** o que la petición edite, restablezca o fije el Área personal estándar. | Dashboard, Choice | `classes/hook_callbacks.php:43` |
| RN-017 | Un panel personal está siempre activado: solo los paneles del sitio se activan y se desactivan. | Dashboard | `classes/access.php:255`, `classes/external/set_enabled.php:54` |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. | Dashboard | `classes/dashboard/manager.php:249`, `classes/event/dashboard_event.php:31` |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. | Dashboard, ExchangeFile | `classes/dashboard/store.php:333`, `classes/dashboard/manager.php:178`, `classes/exchange/importer.php:393` |
| RN-020 | Quien elimina el panel personal de otra persona puede avisarla. No se avisa de un panel del sitio ni de uno propio, ni se avisa a una cuenta eliminada o suspendida. | Dashboard | `classes/dashboard/deletion_notice.php:36` |
| RN-021 | Un fichero que lleva nombres de usuario y nombres completos de personas solo se descarga tras preguntar. | ExchangeFile, AudienceRule | `export.php:62`, `classes/audience/assignment_store.php:108` |

## Ciclos de vida

![Ciclo de vida de un panel](./entity-states/entity-states.svg)
