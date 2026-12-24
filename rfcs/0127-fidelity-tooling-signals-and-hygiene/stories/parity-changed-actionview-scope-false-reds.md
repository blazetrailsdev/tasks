---
title: "parity:changed actionview-scoped body-pins and call-args disagree with the full run"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): a scoped run of actionview passes every gate on `main` at 2198674e0d, where this story reports it red"
---

## Context

On trails#11231, `pnpm parity:changed --full` failed for actionview, which was
in scope only because the PR touched `packages/actionview/test/support/compile-template.ts`.
It reported a STALE body pin (`actionview template/error.rb:message`) and five
NEW call-args rows in `actionview/log-subscriber.ts` (`start`,
`render_template`, `render_layout`, `render_partial`, `render_collection`).
The PR touched neither file. The same gates run against a full regeneration
(`API_COMPARE_FORCE=1 pnpm parity:api`, then
`packages/parity/lib/api-compare/lint-body-pins.ts` and `lint-call-args.ts`,
as CI runs them) passed: 15846 pins OK, call-args OK. So the actionview-scoped
run's artifact disagrees with the full one, and any PR touching actionview
gets a local red it cannot fix.

## Acceptance criteria

- With actionview in scope, `pnpm parity:changed` reports the same body-pins
  and call-args verdict for actionview as the full-surface run.
- A regression check covering an actionview-scoped run.
