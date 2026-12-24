---
title: "A scoped parity:api run leaves a partial rails-api.json, and the privates manifest built from it reds unbacked-internal-needs-receipt"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` runs a scoped `parity:api` for each package. That run overwrites `packages/parity/lib/api-compare/output/rails-api.json` with a manifest holding only the scoped package (seen: `{"sqlite3": 4}` after a sqlite3-scoped run).

`scripts/build-rails-privates-manifest.ts` then builds `packages/parity/eslint/rails-private-methods.json` from that file ("4 files (16 names)"). It neither warns nor fails.

From then on, the pre-commit lint-staged run of `blazetrails/unbacked-internal-needs-receipt` flags every `@internal` member in any other package as "no Rails-private counterpart". Seen on trails#11056:

- `conditionsLambdas` in `activesupport/lib/callbacks.ts:666`, private in Rails at `vendor/rails/v8.0.5.2/activesupport/lib/active_support/callbacks.rb:307,326`;
- eight activerecord names on a merge commit.

This blocks commits that are correct. The only recovery is `pnpm build` followed by `API_COMPARE_FORCE=1 pnpm parity:api` and a rebuild of the manifest (999 files, 13845 names). `rails-privates-manifest-silently-empty-without-api-compare-output` fixed the empty case, not this partial one.

## Acceptance criteria

- A scoped `parity:api` run does not leave a partial `rails-api.json` where the privates-manifest builder treats it as the full tree. For example, write scoped output elsewhere, or record its scope and have the builder refuse or merge.
- `build-rails-privates-manifest.ts` (or the rule) detects a partial manifest and stays quiet, as it does when the manifest is missing, rather than reporting false positives.
- A test pins that a scoped run followed by a manifest build does not make `unbacked-internal-needs-receipt` report a real Rails-private member.
