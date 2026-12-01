---
title: "parity:changed --full: unscoped parity:api reads the scoped rails-api.json"
status: draft
updated: 2026-12-01
rfc: "0061-ci-failures"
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

On trails#10956, `pnpm parity:changed --full` failed its unscoped `parity:api` step with
`@inlinedFrom names no Ruby body: activerecord/connection-adapters/sql-type-metadata.ts … the manifest has no
ActiveRecord::ConnectionAdapters::Deduplicable::ClassMethods#new`. That branch did not touch activerecord, and a
standalone `API_COMPARE_FORCE=1 pnpm parity:api` passed on the same tree. The scoped runs that `parity:changed`
performs just before the unscoped step appear to leave `scripts/api-compare/output/rails-api.json` holding only
the scoped packages, and `compare.ts` (`inlinedHookTags`, `scripts/api-compare/inlined-bodies.ts:47`) then reads
that partial manifest.

## Acceptance criteria

- `pnpm parity:changed --full` on a branch that changes ruby-compat plus one other package passes its unscoped
  step whenever a standalone `pnpm parity:api` passes, for example by rebuilding or restoring the full Ruby
  manifest before the unscoped compare.
- A test in `scripts/` pins the ordering.
