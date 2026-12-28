---
id: UC-021
name: rememberChoice
title: Remember my choice
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Remember my choice — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/rememberChoice/README.md) | [Analysis](../../../analysis/use-cases/rememberChoice/README.md) | **Design** | [Implementation](../../../implementation/use-cases/rememberChoice/README.md) | [Tests](../../../implementation/use-cases/rememberChoice/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/rememberChoice/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `set_remember::execute` | web service | `classes/external/set_remember.php:53` |
| `resolver::remember` | method | `classes/audience/resolver.php:168` |
| `preferences::site_remembers` | method | `classes/preferences.php:51` |
| `Switcher` (`turn`) | React component | `js/esm/src/Switcher.tsx:51` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_set_remember` | `remember` | `remember` | no `local/multidash:view`; the site does not keep choices |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `user_preferences` | update (`local_multidash_remember`, `local_multidash_current`) |
