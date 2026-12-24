---
title: "Call gate does not flag a dropped Ruby predicate guard (using_node?)"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

`Rails::Generators::AppBase#node_version`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb:550-556`) is
wrapped in `if using_node?`. trails#11499 dropped that guard in
`packages/trailties/lib/generators/app-base.ts` `nodeVersion`, a deviation
justified by trailties' `.ruby-version` → `.node-version` mapping.
`@missingRailsCall using_node? — PERMANENT` was added at the call site, and
`pnpm parity:changed` rejected it: "1 STALE @missingRailsCall tag(s) whose call
is no longer flagged … nodeVersion using_node?". So the call gate does not
report a Ruby predicate call that is missing from the TS body, and a dropped
guard has no receipt it will accept.

## Acceptance criteria

- Find why `parity:api --calls` does not flag `using_node?` missing from
  `nodeVersion`: predicate-call extraction, `?`-name normalization, or
  crediting `usingNode` from elsewhere in the class.
- The gate flags a missing predicate call, so `nodeVersion` can carry
  `@missingRailsCall using_node? — PERMANENT`.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count of the new rows on `main` first and put it in the PR body.
- This makes the existing call gates see more. It adds no entry to `GATES`, no CI step and no new mark, so it
  does not wait for the stats stories. New rows are converged, or go in the call gates' own baseline with
  a reviewed reason.
- **Stats database.** The `Calls (advisory)` and `Call args (advisory)` lines keep their text. Their totals step
  up on this commit, and trailmap stores them, so the PR body gives the totals before and after.
