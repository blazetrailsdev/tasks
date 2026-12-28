---
title: "Run the website's src tests in CI"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

CI's Website job (`.github/workflows/ci.yml`) runs vitest only over `packages/website/scripts/`, so tests under `packages/website/src/lib/`, such as `parity.test.ts`, run only by hand. That file covers `loadParity`, which supplies the parity figures on the homepage, `/loves-rails` and `/api/`. trails#11983 added a case to it. Raised in review of trails#11983.

## Acceptance criteria

- A CI job runs every `*.test.ts` under `packages/website/src/`, and fails when one fails.
- `pnpm guards` passes.
