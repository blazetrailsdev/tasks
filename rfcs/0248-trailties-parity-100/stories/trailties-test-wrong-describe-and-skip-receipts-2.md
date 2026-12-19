---
title: "trailties: fix the 17 lazy-route-set wrong describes and own the 41 unreceipted skips"
status: in-progress
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
cluster: receipts
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11575
claim: "2026-12-19T16:05:58Z"
assignee: "plugin-prerelease-generate-runs-npm-despite-skip-install"
blocked-by: null
closed-reason: null
---

## Context

On trails `3136611dbf`, `pnpm parity:test -- --package trailties` reports 17 wrong describes and 165 skips, of which
124 are permanent. That leaves 41 skips without a `PERMANENT-SKIP:` receipt. These crept back in after
`trailties-test-wrong-describe-and-skip-receipts` closed.

- Wrong describe: all 17 are in `packages/trailties/test/engine/lazy-route-set.test.ts`, which uses one flat
  `describe("engine::LazyRouteSetTest")`. Rails nests `module Engine` and then `class LazyRouteSetTest`
  (`vendor/rails/v8.1.4.1/railties/test/engine/lazy_route_set_test.rb`). Nest the describes to match.
- Skips: list every `it.skip` / `describe.skip` under `packages/trailties/test/` that has no `PERMANENT-SKIP:`
  line. Each one is parked `BLOCKED: <story-id>`, which counts only while that story is open. A skip whose
  story is done is re-run and ported. Every other skip gets an owning story or a receipt from a ratified section.
  The `BLOCKED:` slugs seen today are `isolation-harness-cache-store-is-mem-cache-store` (4),
  `pending-migration-error-run-pending-migrations-action` (2), `rack-etag-digests-to-ary-response-bodies`,
  `location-to-s-renders-ruby-frame-format` and `engine-models-seated-without-invented-initializers`.

## Acceptance criteria

- [ ] Wrong describe is 0 for trailties.
- [ ] Every remaining non-permanent skip has a `BLOCKED: <id>` line naming an open story in the tasks index, and
      the story list is written in the PR description.
