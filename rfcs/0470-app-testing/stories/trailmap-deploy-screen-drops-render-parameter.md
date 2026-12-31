---
title: "trailmap-deploy-screen-drops-render-parameter"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#312
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: null
closed-reason: null
---

## Context

Split from `vi-mock-reaches-booted-app-modules`. trailmap boots the app from
`setupFiles: ["test/test-helper.ts"]` (`vitest.config.ts`), so the app's modules
load before a test file's `vi.mock` registers, and the app keeps the real module.
`vi.spyOn` on the module's namespace does reach the app: both share Vitest's
module instance. Verified in a generated app with the same `setupFiles` layout,
and documented in `packages/website/docs/guides/testing.md`, "Stubbing a Module".

trailmap's `app/models/deploy-log.ts:77` still takes an injectable `render`
parameter that Rails does not need (`Minitest::Mock#stub`).

## Acceptance criteria

- `deployScreen` in trailmap's `app/models/deploy-log.ts` has no `render` parameter,
  and neither does `DeployLog.screen` in `rails/`.
- Its tests stub `renderPaneLog` with `vi.spyOn` on the `lib/ringo-core.ts` namespace.
