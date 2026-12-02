---
title: "Triage open 0154 ruby-compat deviation stories against the source: batch rb-obj-ru (63 stories)"
status: in-progress
updated: 2026-12-01
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: backlog
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 0
priority: null
pr: trails#10991
claim: "2026-12-01T22:48:51Z"
assignee: "boot-graph-ratchets-largest-cycle-and-subpath-closures"
blocked-by: null
closed-reason: null
---

## Context

`0154-ruby-compat-surfaced-deviations` held 313 open stories on 2026-12-01: 294 `draft`, 13 `blocked`, 6 `ready`, with one in `tasks ready`. The audit of that date (trailmap `ruby-compat-structure-cycles-perf-20261201T183959Z`) read every title but probed the source for about 80 of them. That pass closed 3 as converged and 2 as duplicates and rewrote 12 to their remainder, so a meaningful share of the rest is stale.

This batch is the 63 open stories from `rb-obj-as-string-has-no-proc-arm` to `ruby-compat-seats-loaded-features-and-load-path` in slug order.

Leads from the audit:

- Likely converged, code arm present, no test run: `rb-obj-is-kind-of-misses-module-extend-object`, `rbfsend-raises-for-undef-method-shadow`.
- `rb-obj-class-answers-string-for-symbol` conflicts with the package README § "Core classes are class objects; `Symbol` is seated but classifies nothing": operator ruling, then close.
- Export exists, consumer not checked: `ruby-compat-timeout-timeout`, `ruby-compat-hash-has-no-include-predicate`.
- `ruby-compat-kernel-at-exit` is blocked although `atExit` exists (`packages/ruby-compat/lib/process-adapter.ts:444`).

## Acceptance criteria

- [ ] Every open story in the range has one verdict, recorded in the PR body or its close reason: converged (closed, citing the trails `file:line` that satisfies it), half-converged (a "Converged so far" section and a trimmed criteria list, as `ruby-compat-has-no-kernel-uri-seat` has), duplicate (closed against the story that keeps the criterion), conflicts with a ruling (closed `FALSIFIED:`, or sent to the operator), or valid.
- [ ] No story is closed on its title: each close cites a probe of the current source.
- [ ] A story that names `rbFPublicSend` (removed) or a `packages/*/src/` path has those corrected when it is otherwise edited.
- [ ] State changes go through `tasks` verbs; prose changes are markdown commits to the tasks repo.

## Notes

No trails code changes, so `est-loc` is 0. Re-list the range from `pnpm tasks list --rfc 0154-ruby-compat-surfaced-deviations` before starting; the bucket moves daily.
