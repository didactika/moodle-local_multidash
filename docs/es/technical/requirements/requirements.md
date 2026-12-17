---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Catálogo de requisitos

## Funcionales

| ID | Requisito | Prioridad | Origen | Casos de uso |
| --- | --- | --- | --- | --- |
| RF-001 | Cada persona encuentra, al abrir el Área personal, el panel pensado para ella, dibujado con sus secciones, columnas, bloques y diseño. | Debe | `classes/hook_callbacks.php`, `classes/audience/resolver.php` | UC-001 |
| RF-002 | Una persona que puede ver varios paneles cambia entre ellos, y la elección se puede conservar para las sesiones siguientes. | Debe | `classes/audience/resolver.php`, `classes/preferences.php`, `classes/external/set_remember.php` | UC-002 |
| RF-003 | Un administrador crea, renombra, duplica y elimina los paneles del sitio; uno nuevo empieza con los bloques del Área personal predeterminada. | Debe | `classes/dashboard/manager.php` | UC-003 |
| RF-004 | Un administrador ordena, activa y desactiva los paneles del sitio; el orden decide cuál se encuentra primero. | Debe | `classes/external/move_dashboard.php`, `classes/external/set_enabled.php` | UC-004 |
| RF-005 | Un panel se dispone en hasta 12 secciones de 1 a 4 columnas, cuyas anchuras se eligen o se arrastran; los bloques siguen la disposición. | Debe | `classes/dashboard/layout.php`, `amd/src/edit.js`, `amd/src/local/edit/` | UC-005 |
| RF-006 | Un panel tiene un diseño: título, descripción, anchura de la página, cajón de bloques, marco de los bloques, espacio y un color del tema. | Debería | `classes/external/save_design.php` | UC-006 |
| RF-007 | Un panel del sitio se asigna a todos, a roles, a cohortes o a personas. | Debe | `classes/form/audience_form.php` | UC-007 |
| RF-008 | Una persona autorizada copia un panel o empieza uno nuevo que solo ve ella, y los gestiona en Mis paneles. | Debería | `copy.php`, `mine.php` | UC-008 |
| RF-009 | Los paneles se exportan a un fichero JSON con sus bloques, su diseño y su audiencia. | Debería | `classes/exchange/exporter.php` | UC-009 |
| RF-010 | Los paneles se importan desde un fichero tras revisar lo que le falta al sitio. | Debería | `classes/exchange/importer.php` | UC-010 |
| RF-011 | Quien está autorizado ve, previsualiza y elimina todos los paneles, incluidos los personales. | Debería | `report.php` | UC-011 |
| RF-012 | Eliminar un rol, una cohorte o un usuario en Moodle quita lo que apuntaba a él. | Debe | `classes/observer.php` | UC-012 |
| RF-013 | Otros plugins añaden tipos de audiencia mediante un gancho. | Podría | `classes/hook/audience_types.php` | UC-013 |
| RF-014 | Los paneles pueden ser la página de inicio del sitio. | Podría | `classes/hook_callbacks.php` | UC-001 |
| RF-015 | Cada persona puede plegar las secciones, según lo permita el sitio. | Podría | `amd/src/fold.js`, `classes/preferences.php` | UC-001 |
| RF-016 | Cada acción de las listas y del modo edición es una función de servicio web. | Debería | `db/services.php` | UC-004, UC-005, UC-006, UC-010, UC-011 |

## No funcionales

| ID | Atributo de calidad | Requisito | Medida | Prioridad |
| --- | --- | --- | --- | --- |
| RNF-001 | Compatibilidad | El plugin funciona en Moodle 4.5 a 5.2 (línea `MOODLE_405_STABLE`) y en 5.3 (`main`). | CI en los dos extremos de cada línea | Debe |
| RNF-002 | Rendimiento | Los paneles de una persona se leen en una sola consulta, sea cual sea el número de tipos de audiencia. | Una consulta en `resolver::available` | Debe |
| RNF-003 | Accesibilidad | Todo lo que se arrastra también se puede hacer con el teclado: las secciones, las filas y las líneas entre columnas se mueven con las teclas de flecha. | Behat con teclas | Debe |
| RNF-004 | Privacidad | El plugin declara, exporta y elimina los datos personales que conserva. | Pruebas del proveedor de privacidad | Debe |
| RNF-005 | Temas | Los colores proceden solo del tema, y el plugin nunca cambia el marcado de Moodle. | Revisión | Debe |
| RNF-006 | Localización | Todo texto es una cadena de idioma, en inglés, español, portugués, italiano y francés. | Paquetes de idioma | Debería |
