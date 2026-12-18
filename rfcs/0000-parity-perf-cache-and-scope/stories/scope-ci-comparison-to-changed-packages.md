---
title: "Scope CI parity comparison to changed packages using parity:changed's plan"
status: draft
updated: 2026-12-18
rfc: "0000-parity-perf-cache-and-scope"
cluster: parity-perf-scope
packages: ["parity"]
deps: ["narrow-parity-changed-global-inputs"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/changed.ts` `plan` (:78) splits a change into the units it
touches and `SHARED_PACKAGES` (:37, `ruby-compat`, `activesupport`). Locally
`pnpm parity:changed` already runs only those units. On CI, a PR that reaches
the whole surface runs the full "Rails API/Test Comparison" job (644s in run
50309740941), while `scripts/ci/scoped-comparison.sh` serves the scoped lane.

**Needs an operator decision:** CI's whole-surface run is the documented
backstop behind `parity:changed`, and this story narrows it on PRs. See the
RFC's open question 1. Do not start before it is answered.

## Acceptance criteria

- [ ] On a PR, CI comparison runs the units `plan` returns, plus their dependents.
- [ ] The full comparison still runs on push to `main`, and on any PR touching
      `packages/ruby-compat`, `packages/activesupport`, `packages/parity`,
      `parity.config.ts` or `vendor/sources.lock.json`.
- [ ] The `parity-outputs-<sha>` artifact and step names trailmap reads stay on
      every push to `main`.
- [ ] PR body shows job time on a one-package PR, before and after.
