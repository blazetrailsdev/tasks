---
title: "An unscoped parity:test after parity:changed compares against the scoped Rails test manifest"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11428
claim: "2026-12-14T14:27:47Z"
assignee: "convention-changes-name-the-constant-tables-they-may-stale"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` replaces `packages/parity/lib/test-compare/output/rails-tests.json` with a manifest scoped to the changed units. `railsOutputFresh` (`packages/parity/lib/test-compare/orchestrate.ts`) decides freshness on mtime against `RAILS_INPUTS` only, so a later unscoped `pnpm parity:test` prints "Rails test manifest is current; skipping Ruby extract" and compares every package against the scoped manifest.

Seen on trails#11426: after `parity:changed` (scope `actiondispatch`, `chat`) the file was 516 KB instead of 44 MB, and `pnpm parity:test --assertions` reported about 350 `STALE assertion receipt` lines for packages that were simply missing. `TEST_COMPARE_FORCE=1` cleared them.

`parity-changed-full-unscoped-reads-scoped-rails-manifest` (trails#11165, done) fixed the same fault for `rails-api.json`; this is the test-compare half.

## Acceptance criteria

- An unscoped `pnpm parity:test` after a scoped `pnpm parity:changed` re-extracts, or reads the shared cache, instead of reusing the scoped `rails-tests.json`.
- The scope is read from the manifest, as the api-compare fix does, and not inferred from file size.
- A test covers a scoped manifest newer than every `RAILS_INPUTS` entry.
