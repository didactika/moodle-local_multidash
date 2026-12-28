---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.3 o posterior, TypeScript, SCSS |
| Framework | Moodle 5.3, React (`version.php:32`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml` |
| Pruebas | PHPUnit, Behat, Jest |
| Construcción y ejecución | Estilos: `node tools/build-styles.mjs`; componentes: la construcción de Moodle |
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
