---
title: Privacy
summary: What the plugin stores about people, why, when it is deleted and what leaves the site.
order: 30
---

## What is stored

| Where | What | Why |
|---|---|---|
| Table `local_multidash_dash` | Each dashboard: name, description, owner (empty for the site), who last changed it, the times of creation and change, status, order, layout and design | To show and manage the dashboards |
| Table `local_multidash_assign` | Who can see each dashboard of the site: the kind of audience and the role, cohort or person | To decide who sees it |
| Blocks of Moodle | The blocks of each dashboard, as block instances of the system context (dashboards of the site) or of the user context of the owner (personal dashboards) | To draw the dashboard |
| User preferences | `local_multidash_current` (the dashboard chosen), `local_multidash_remember` (**Remember my choice**) and `local_multidash_collapsed` (the folded sections) | To keep each person's choices |

## When it is deleted

- When a user is deleted, their personal dashboards are deleted, and so are the rules that named them.
- When a role or a cohort is deleted, the rules that named it are deleted.
- Deleting a dashboard deletes its blocks, its audience and the choices that pointed at it.
- Uninstalling the plugin deletes its dashboards, blocks, audiences and preferences.

## Requests about personal data

The plugin implements the Privacy API of Moodle. An export holds the person's own dashboards, the dashboards given to them by name, the dashboards of the site they changed last and their preferences. A deletion removes their personal dashboards and the rules that named them, and forgets them as the last editor of a dashboard of the site.

## What leaves the site

Nothing: the plugin sends no data to other services. An export file, which a person with permission downloads, holds dashboard names, descriptions, block settings and, for dashboards of the site, the roles, cohorts and usernames of the audience.
