---
title: "start-application-takes-no-arguments-with-caller-supplied-modules"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`converge-arity-mismatches-the-gate-seeded` listed `SystemTestCase.startApplication(vitest, viteModule, playwright)` (`packages/actionpack/lib/action-dispatch/system-test-case.ts:85`) against `start_application`, which takes no arguments (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/system_test_case.rb:128-136`). It is the one row left in `packages/actionpack/parity/arity-mark.json`.

trails#11989 first made it take no arguments by importing the three modules itself. That broke `packages/actionpack/test/published-entry-points.trails.test.ts` ("reach neither vite nor vitest"): `system-testing-driver-reaches-playwright-through-a-constant-specifier` (trails#10243) requires the caller to supply them, because an AOT compiler can pull a literal `import()` into the binary. The change was taken out, since the version that satisfies both touches every caller and did not fit the PR.

One shape that satisfies both: the caller fills slots on the exported `vite` object (`packages/actionpack/lib/action-dispatch/system-testing/server.ts:9`), then calls `startApplication()`. `vite.createServer` and `vite.playwright` exist; Vitest's `afterAll`, `expect` and `inject` need one.

Callers:

- `packages/actionpack/test/action-dispatch/system-test-case.trails.test.ts`, `system-test-case.system.test.ts`
- `packages/{actiontext,devise-passwordless,lexxy,turbo}/test/application-system-test-case.ts`
- `packages/trailties/lib/generators/test-unit/{system,scaffold}/templates/application_system_test_case.ts.tt`, `packages/trailties/lib/generators/trails/app/templates/test/application-system-test-case.ts.tt`, `packages/trailties/test/application/test-runner.test.ts`
- `examples/chat/test/application-system-test-case.ts`, `examples/electron-writebook/test/application-system-test-case.ts`

## Acceptance criteria

- `startApplication()` takes no arguments, and `packages/actionpack/parity/arity-mark.json` is gone.
- `published-entry-points.trails.test.ts` passes unchanged: no `import()` of vite, vitest or playwright in actionpack's published `lib/`.
- Every caller above is updated, `pnpm examples:typecheck` passes, and the `*.system.test.ts` files still drive a real browser.
- `requirePlaywright`'s message in `system-testing/driver.ts` says how to supply the module.
