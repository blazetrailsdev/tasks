---
title: "Ship the engine's en locale (short distance-in-words)"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §7. `vendor/solid_errors/v0.9.1/config/locales/en.yml:33-73` defines one
subtree, `en.datetime.distance_in_words.short`, with sixteen keys
(`about_x_hours`, `about_x_months`, `about_x_years`, `almost_x_years`,
`half_a_minute`, `less_than_x_seconds`, `less_than_x_minutes`,
`over_x_years`, `x_seconds`, `x_minutes`, `x_days`, `x_months`, `x_years`,
each with `one` / `other` where it pluralises). Lines 1-31 are the Rails
generator's comment header.

The only reader is `_row.html.erb:20`:
`time_ago_in_words(last_seen_at, scope: 'datetime.distance_in_words.short')`.

An engine's `config/locales` is added to the i18n load path by trailties
(`packages/trailties/lib/engine.ts:518`).

## Acceptance criteria

- [ ] The locale ships at the engine's `config/locales/` in the format
      trails' i18n loads from a package (check how
      `packages/activesupport/lib/locale/en.ts` and an engine's
      `config/locales` are loaded, and use the engine path, not a hand
      registration).
- [ ] Every key and value matches the YAML, including the quoted ones
      (`">%{count}y"`, `"%{count}s"`) and the unquoted `.5m` and `<1m`, which
      YAML reads as strings.
- [ ] The file is in the published package: `build` copies it to `dist` if it
      is not compiled TypeScript.
- [ ] Note what the YAML does not define: `x_hours` and `about_x_days` are
      absent, so `time_ago_in_words` with this scope raises or falls back
      for those ranges exactly as Rails does. A test pins the behaviour for
      a 3-hour-old time (`about_x_hours`) and records, without fixing, what
      a missing key gives.
- [ ] A `.trails.test.ts` boots the dummy and asserts
      `I18n.t("datetime.distance_in_words.short.x_minutes", { count: 5 })` is
      `"5m"`.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/locale.trails.test.ts
```
