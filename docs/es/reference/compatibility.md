---
title: Compatibilidad
summary: Las versiones de Moodle de cada línea del plugin y cómo pasar de una a otra.
order: 50
---

| Moodle | Rama | Versiones |
|---|---|---|
| 4.5 a 5.2 | `MOODLE_405_STABLE` | `X.Y.Z-m405` |
| 5.3 | `main` | `X.Y.Z-m503` |

Las dos líneas tienen las mismas funciones. Use un tema basado en Boost.

## Pasar a Moodle 5.3

1. Actualice Moodle a la versión 5.3.
2. Sustituya los ficheros del plugin por los de una versión `-m503`, o extraiga `main` en `public/local/multidash`.
3. Termine la actualización en **Administración del sitio** o con `php admin/cli/upgrade.php`.

Los paneles, sus bloques y sus audiencias permanecen en la base de datos. Haga una copia de seguridad de la base de datos antes de actualizar.
