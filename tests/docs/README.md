# Documentation captures

One recipe per capture. Each runs in English and in Spanish and writes to `docs/_assets/<language>/`. What the recipes share (site, account and `before` command) is in `_defaults.json`; `data/` holds the files they use.

## Site

A local Moodle 4.5 to 5.2 with the plugin installed from a checkout of the repository (the release ZIP carries English only), the English and Spanish language packs and the theme Boost. Recipes point at `http://localhost:8405`; another one can be given when they run. The import recipes upload a file, so the **Upload a file** repository has to be on, as it is by default.

## Environment

- `DOCS_PASSWORD`: password of the example accounts. `seed.php` sets it when it creates them.
- `DOCS_SEED`: the command that runs `seed.php` on the site, as the web server user and with `DOCS_PASSWORD`. The recipes run it before each capture, and add `--fold` where they need it. For a site in a container:

  ```bash
  export DOCS_SEED='docker exec -u <web user> -e DOCS_PASSWORD <container> php <Moodle root>/local/multidash/tests/docs/seed.php'
  ```

  For a site on this machine, `php <Moodle root>/local/multidash/tests/docs/seed.php`.

## Example data

All names are invented. Create the data, or bring it back to its initial state, from the Moodle root:

```bash
DOCS_PASSWORD='<password>' php local/multidash/tests/docs/seed.php
```

Run it as the web server user. From Moodle 5.1 the path is `public/local/multidash`. `--fold` also turns **Sections can be folded** on, and `--remove` deletes the accounts, roles, cohorts, courses and dashboards.

| Account | Name | Roles |
| --- | --- | --- |
| `mdadmin` | Marta Quiroga | Manager and `mdsiteadmin` (`moodle/site:config`) |
| `mdmanager` | Noelia Serrat | Manager |
| `mdteacher` | Lucas Ferrand | None in the system context |
| `mdstudent` | Iker Valdemoro | `mdauthor` (`local/multidash:manageown`) |

- Cohorts `Northfield programme 2026` and `Northfield alumni`.
- Courses `Sustainable Cities`, with the assignment `Neighborhood survey`, and `Field Research Methods`.
- Dashboards of the site `Study`, `Teaching`, `Scholarships` (disabled) and `Campus`, and the personal dashboard `My week` of `mdstudent`.

The script also moves the Moodle dashboard to the end of the list. The import captures upload `data/dashboards-example.json`.

## Capture

Run the recipes from the root of the repository, with both variables set and the `before` commands allowed.

Some recipes change the data, so every recipe starts from the example data: `_defaults.json` runs `data/seed.mjs` before each recipe and language, and `folded` runs it with `--fold`. Without them nothing is restored. Run `seed.php --remove` when you finish.
