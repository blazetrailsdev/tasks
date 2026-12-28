---
title: "Guard the callback and to_sql manifests against partial regeneration"
status: ready
updated: 2026-07-27
rfc: "0332-parity"
packages: ["parity", "scripts"]
cluster: null
deps: []
deps-rfc: []
est-loc: 100
priority: 8
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Some ESLint rules read a committed manifest generated from the vendored Ruby. A run over an incomplete tree can write a shorter manifest, and a lost entry only means that the rule stops enforcing it. `packages/parity/eslint/rails-deprecated-methods.json` is guarded: its builder refuses an incomplete tree, and CI runs `--check-deprecated`.

Two committed siblings have no such check (trails `dfe898c189`):

- `packages/parity/eslint/rails-callback-invocations.json`, written by `packages/parity/lib/api-compare/build-rails-privates-manifest.ts` (`CALLBACK_OUT`). When the Ruby directory is missing it writes an empty manifest.
- `packages/parity/eslint/rails-tosql-classes.json`, written by `scripts/build-rails-tosql-manifest.ts`.

The CI path filter is no longer a problem: the comparison gate matches everything under `packages/`. The file-structure manifest is not committed.

## Acceptance criteria

- Each of the two builders refuses to write when its Ruby source is missing or incomplete.
- CI fails when either committed file differs from a fresh build, beside the "Deprecation manifest up to date" step.
- The comparison reuses the one the deprecation manifest uses.
