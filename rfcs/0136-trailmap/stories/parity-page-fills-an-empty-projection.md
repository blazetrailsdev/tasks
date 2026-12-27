---
title: "The parity page fills an empty projection, as it says it does"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

With an empty `parity_days` and `STATS_DB` set, `/graphs/parity` says the projection "fills itself on the first page load, so a refresh of this page should do it". It never does. Seen while taking the screenshots for trailmap#299: every load showed the card until `pnpm parity:sync` was run.

- `app/controllers/parity-graphs-controller.ts:92` `show` only counts `ParityDay` rows. The refresh is in `data` (`:168`, `refreshProjectionIfStale`).
- `app/views/parity-graphs/show.html.tse:20` loads the chart script, the only caller of `data`, only when `charted` is true.

So an empty projection is never refreshed from the page, though `app/models/parity-refresh.ts` documents the first page load as what fills it. The fill took about 24 s for 41,349 rows on a copy of the live stats, so doing it inside `show` has a cost.

## Acceptance criteria

- [ ] With `STATS_DB` set and `parity_days` empty, opening `/graphs/parity` leads to a filled projection and a drawn chart without `pnpm parity:sync`, and the card says what is happening meanwhile.
- [ ] With no `STATS_DB`, the page still renders its "no STATS_DB" text.
- [ ] A test starts from an empty projection and fails on today's code.
- [ ] The Rails twin does the same, or `rails/DEVIATIONS.md` says why not.
