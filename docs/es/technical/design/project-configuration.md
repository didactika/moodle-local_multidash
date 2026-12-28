---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.1 o posterior, JavaScript, SCSS |
| Framework | Moodle 4.5 a 5.2 (`version.php:32`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml` |
| Pruebas | PHPUnit, Behat |
| Construcción y ejecución | Estilos: `node tools/build-styles.mjs`; scripts: la construcción de JavaScript de Moodle |
| Integración continua | `.github/workflows/ci.yml` |

## Ajustes del sitio

| Ajuste | Valor inicial | Qué hace | Ubicación |
| --- | --- | --- | --- |
| `replacedashboard` | Activado | Abre los paneles en lugar del Área personal estándar. | `settings.php:49` |
| `remembercurrent` | Activado | Conserva el panel elegido para la próxima vez. | `settings.php:55` |
| `collapsiblesections` | Desactivado | Permite que cada persona pliegue las secciones. | `settings.php:61` |

Se explican en [Ajustes](page:reference/settings).

## Variables de entorno

Ninguna: el plugin solo lee la configuración de Moodle.
