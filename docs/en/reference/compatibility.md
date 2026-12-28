---
title: Compatibility
summary: The Moodle versions of each line of the plugin and how to move between them.
order: 50
---

| Moodle | Branch | Releases |
|---|---|---|
| 4.5 to 5.2 | `MOODLE_405_STABLE` | `X.Y.Z-m405` |
| 5.3 | `main` | `X.Y.Z-m503` |

Both lines have the same features. Use a theme based on Boost.

## Move to Moodle 5.3

1. Upgrade Moodle to 5.3.
2. Replace the files of the plugin with those of a `-m503` release, or check out `main` in `public/local/multidash`.
3. Finish the upgrade in **Site administration** or with `php admin/cli/upgrade.php`.

The dashboards, their blocks and their audiences stay in the database. Back up the database before any upgrade.
