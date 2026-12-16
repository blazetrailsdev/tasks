---
title: "Call gate does not flag a dropped Ruby predicate guard (using_node?)"
status: draft
updated: 2026-12-16
rfc: "0332-parity"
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
