---
title: "A mark whose gate did not run shows an older commit's ratio as its latest"
status: draft
updated: 2026-12-25
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On `/packages/:name/deviations`, a mark whose gate did not run on the newest commit shows an older commit's ratio as its latest value, with nothing to say so.

`app/controllers/packages-controller.ts:502` (`deviations`) loads every `package_mark_stats` row for the package, takes `rows.at(-1)` as the latest and calls `markLatest(last, meta.gateNote(mark))`. `meta` is the newest `package_meta` row, but `last` can belong to an older commit. No mark row is stored for `params` or `predicates` when their gate is `not-run`, so `last` is then the previous commit that measured it. `markLatest` (`app/controllers/packages-controller.ts:182`) uses the note only when the row has no value and `total` is null, so a ratio row keeps its old figure. The twin does the same: `rails/app/controllers/packages_controller.rb:188` and `mark_latest` at `:289`.

This predates trailmap#293, which added the notes; its review recorded it. The `coverage` field the notes read comes from trails#11825. A package page must behave as it does today while `coverage` is absent.

## Acceptance criteria

- When the newest `package_meta` row says a mark's gate is `not-run` or `not-enrolled` and the mark's last row is from an older commit, the latest cell shows the note, not the older figure as if it were current. The trend line may keep the older points.
- A mark measured on the newest commit still shows its value or ratio, and so does every mark when `coverage` is absent.
- Both apps do the same, with a test in `test/controllers/package-pages.test.ts` and `rails/test/controllers/package_pages_test.rb` that stores a ratio on an older commit and `not-run` on the newest.
