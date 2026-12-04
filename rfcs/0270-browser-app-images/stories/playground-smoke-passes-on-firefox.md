---
title: "playground-smoke-passes-on-firefox"
status: draft
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps:
  - playground-smoke-firefox-service-worker-bypass
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11097 added the extensionless-import reload step to `packages/website/playground/scripts/smoke.mjs` and verified it on chromium and webkit. Firefox is unverified for two reasons:

- `.github/workflows/playground.yml`'s `browsers` job picks the matrix `["chromium","webkit"]`, so no firefox smoke runs in CI.
- Locally, `BROWSER=firefox node scripts/smoke.mjs` times out at the first-boot `waitForFunction` (smoke.mjs:~106, 120s), before any step. Unmodified `main` (b3f1ff49d6) fails the same way.

## Acceptance criteria

- [ ] The playground boots under `BROWSER=firefox` and the whole smoke passes there, including the extensionless-import reload step.
- [ ] The playground CI matrix runs firefox, or the PR records why it does not.
