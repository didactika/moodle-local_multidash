---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Catálogo de requisitos

## Funcionales

| ID | Requisito | Prioridad | Origen | Confirmado por | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Cada persona encuentra, al abrir el Área personal, el panel pensado para ella, con sus secciones, bloques y diseño. | Debe | `classes/hook_callbacks.php:43`, `classes/audience/resolver.php:125` | Responsable del producto | UC-001 |
| RF-002 | Una persona que puede ver varios paneles cambia entre ellos, y decide si la elección se conserva para la próxima vez. | Debe | `classes/audience/resolver.php:145`, `classes/external/set_remember.php:53` | Responsable del producto | UC-002, UC-021 |
| RF-003 | Quien puede cambiar una lista de paneles los crea, renombra, duplica y elimina; uno nuevo empieza con los bloques del Área personal estándar. Quien elimina el panel personal de otra persona puede avisarla. | Debe | `classes/dashboard/manager.php:84`, `classes/dashboard/manager.php:178`, `classes/dashboard/manager.php:211` | Responsable del producto | UC-014, UC-015, UC-016, UC-017 |
| RF-004 | Los paneles se ordenan, y los del sitio se activan y se desactivan; el orden decide cuál se encuentra primero. | Debe | `classes/external/move_dashboard.php:54`, `classes/external/set_enabled.php:54` | Responsable del producto | UC-004, UC-018 |
| RF-005 | Un panel se dispone en hasta 12 secciones de 1 a 4 columnas, cuyas anchuras se eligen o se arrastran; los bloques siguen la disposición. | Debe | `classes/dashboard/layout.php:32`, `classes/dashboard/section.php:34` | Responsable del producto | UC-005 |
| RF-006 | Un panel tiene un diseño: título, descripción, anchura de la página, cajón de bloques, marco de los bloques, espacio entre ellos y color. | Debería | `classes/external/save_design.php:69` | Responsable del producto | UC-006 |
| RF-007 | Un panel del sitio se asigna a todos, a roles, a cohortes o a personas. | Debe | `classes/form/audience_form.php:109` | Responsable del producto | UC-007 |
| RF-008 | Una persona autorizada copia un panel o empieza uno nuevo que solo ella usa, y los gestiona en **Mis paneles**. | Debería | `classes/dashboard/manager.php:178`, `classes/output/manage_page.php:34` | Responsable del producto | UC-008, UC-020 |
| RF-009 | Los paneles se exportan a un fichero con sus bloques, su diseño y su audiencia; antes de descargar un fichero con datos de personas, el plugin dice cuáles y pregunta. | Debería | `classes/exchange/exporter.php:49` | Responsable del producto | UC-009 |
| RF-010 | Los paneles se importan desde un fichero tras revisar lo que le falta al sitio. | Debería | `classes/exchange/importer.php:143`, `classes/exchange/importer.php:215` | Responsable del producto | UC-010 |
| RF-011 | Quien está autorizado ve, previsualiza y elimina todos los paneles, incluidos los personales. | Debería | `classes/access.php:106`, `classes/access.php:118` | Responsable del producto | UC-011, UC-017, UC-023 |
| RF-012 | Eliminar un rol, una cohorte o una persona en Moodle quita lo que apuntaba a ello. | Debe | `classes/observer.php:30` | Responsable del producto | UC-012 |
| RF-013 | Otros plugins añaden tipos de audiencia. | Podría | `classes/hook/audience_types.php:31` | Responsable del producto | UC-013 |
| RF-014 | Los paneles pueden ser la página de inicio del sitio. | Podría | `classes/hook_callbacks.php:129` | Responsable del producto | UC-001 |
| RF-015 | Cada persona pliega las secciones de un panel, cuando el sitio lo permite. | Podría | `classes/preferences.php:70` | Responsable del producto | UC-022 |
| RF-016 | Las acciones de las listas y de la página son funciones de servicio web, a las que también puede llamar un sistema externo. | Debería | `db/services.php:27` | Responsable del producto | UC-004, UC-005, UC-006, UC-010, UC-016, UC-017, UC-018, UC-019, UC-021 |
| RF-017 | Las tres listas se buscan, se filtran y se leen página a página. | Debería | `classes/output/dashboard_list.php:64` | Responsable del producto | UC-011, UC-019, UC-020 |

## No funcionales

| ID | Atributo de calidad | Requisito | Medida | Prioridad |
| --- | --- | --- | --- | --- |
| RNF-001 | Compatibilidad | El plugin funciona en Moodle 4.5 a 5.2, con PostgreSQL y MariaDB. | 10 trabajos de pruebas automáticas pasan en Moodle 4.5 y 5.2, con PHP 8.1 a 8.4. | Debe |
| RNF-002 | Rendimiento | Los paneles de una persona se leen de una vez, sea cual sea el número de tipos de audiencia. | 1 consulta, sea cual sea el número de tipos (`classes/audience/resolver.php:56`). | Debe |
| RNF-003 | Accesibilidad | Todo lo que se arrastra se mueve también con las flechas: las filas de una lista, las secciones y las líneas entre columnas. El objetivo es WCAG 2.2 AA. | 3 de 3 cosas que se arrastran; 1, las filas, tiene prueba automática. | Debe |
| RNF-004 | Privacidad | El plugin declara, exporta y elimina los datos personales que conserva. | 2 tablas y 3 preferencias declaradas; pasan 4 pruebas del proveedor. | Debe |
| RNF-005 | Temas | Un panel sigue al tema del sitio: los 6 colores con nombre y las propiedades personalizadas del tema cambian con él. Solo un color personalizado se mantiene igual (RN-014). | 6 colores con nombre; pasan 2 pruebas de los colores. | Debe |
| RNF-006 | Localización | Todos los textos de la interfaz están traducidos al inglés, español, portugués, italiano y francés. | 5 idiomas con 292 textos cada uno. | Debería |

## Reglas de negocio

Las reglas están en el [modelo de dominio](../domain/README.md); cada caso de uso repite las que aplica.
