---
title: "generated-attribute-date-default-reads-date-today"
status: draft
updated: 2026-12-01
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`GeneratedAttribute#default`'s `date` arm (`packages/trailties/lib/generators/generated-attribute.ts`, `dbDateString(Temporal.Now.plainDateISO())` with the invented `pad2`/`dbDateString` helpers) diverges from Rails' `Date.today.to_fs(:db)` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/generated_attribute.rb:144`). Surfaced in review of trails#10963, which converged the datetime arm to `toFs(Time.now(), "db")`.

Blocker: activesupport's `core-ext/date/conversions.ts` `toFs` takes only a `Temporal.PlainDate`, not the `@blazetrails/date` `Date` that `Date.today` (stubbed by `freezeTime`) returns.

## Acceptance criteria

- The `date` arm reads `Date.today()` and formats it with the activesupport `to_fs(:db)` port.
- `pad2` and `dbDateString` are deleted.
- `default value is date` passes under `freezeTime`.
