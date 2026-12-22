---
title: "CI runs packages/website/playground/test"
status: draft
updated: 2026-12-22
rfc: "0368-website"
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

No CI job runs `packages/website/playground/test/**/*.test.ts`. `vitest.config.ts` (the `other` project's
`include`) collects them, but the Unit Tests job in `.github/workflows/ci.yml` lists its package paths and
`packages/website/playground` is not one of them, and the Website job runs only `vitest run scripts/`.

It has already hidden a red test: trails#11682 added `guest_sign_ins` to chat's image, which broke
`packages/website/playground/test/images.test.ts` on main until trails#11696 updated it. #11696 also put its
`RAILS_ENV` and seeded-picture assertions in that file, so nothing in CI guards them.

`images.test.ts` builds every starter image and takes about 40 s; the other files are quick.

## Acceptance criteria

- A CI job runs every file in `packages/website/playground/test`, on a PR that touches `packages/website/playground`, `packages/browser-runtime` or `examples/chat`.
- A guard fails when a test file the `other` project collects is run by no CI job.
