---
title: "parity:changed misses a stale rails-private-methods artifact that CI fails on"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

CI's "Rails-private runtime artifact up to date" step (`.github/workflows/ci.yml:2620`) reds when `packages/activesupport/test/support/rails-private-methods.generated.ts` differs from what `pnpm rails-privates:manifest` writes. `pnpm parity:changed` (`packages/parity/lib/changed.ts`) has no step for it, so a PR that adds a Rails-private method passes the local check and the pre-push hook, then fails in CI.

It happened on trails#11728: `parity:changed` passed on 6657e8bf38, and the CI job "Rails API/Test Comparison" (run 51194955445, job 158123958442) failed on the missing entries for `packages/devise-i18n/lib/trailtie.ts` and `lib/generators/devise/i18n/views-generator.ts`. The failing step also skipped the method-order, test-name, test comparison and assertion steps after it, so the round showed only the first failure. Draft CI does not run that job, so the failure appeared only once the PR was ready.

The generator is `packages/parity/lib/api-compare/build-rails-privates-manifest.ts`. It needs the Ruby extraction, which `parity:changed` already runs. The manifest covers every package, so the step has to read a whole manifest and not one unit's scoped output (`whole Ruby manifest`, `packages/parity/lib/changed.ts:182`).

## Acceptance criteria

- [ ] `pnpm parity:changed` fails when a fresh `rails-privates:manifest` would change the committed artifact, and names that command.
- [ ] A test covers a changed package whose private methods are missing from the artifact.
- [ ] A run with no artifact drift is not measurably slower.
