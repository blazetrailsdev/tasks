---
title: "Move the test toolchain to vitest 5 and vite 8"
status: in-progress
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: toolchain
packages: ["scripts", "actionpack", "trailties", "vitest-matchers", "browser-runtime", "website"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11760
claim: "2026-12-23T11:24:29Z"
assignee: "toolchain-moves-to-vitest-5-and-vite-8"
blocked-by: null
closed-reason: null
---

## Context

The 2026-12-08 npm dependency sweep moved every minor and patch bump and left
the test toolchain on its current majors, because the move is not mechanical:

- `package.json:191` `vitest ^3.0.0` (locked 3.2.4; latest 5.1.2) and
  `package.json:169` `@vitest/coverage-v8 ^3.2.4` (latest 5.1.2).
- `package.json:190` `vite ^7.3.1` (latest 8.4.1). `packages/trailties/package.json`
  has `vite ^7.0.0` as a runtime dependency and `packages/actionpack/package.json:45-46`
  publishes `vite >=7.0.0` / `vitest >=3.0.0` peers; `packages/vitest-matchers/package.json:33`
  publishes `vitest >=3.0.0`.
- `patches/vite-node@3.2.4.patch` (registered in `pnpm-workspace.yaml`) patches
  a package vitest 4+ no longer ships; what the patch buys has to be re-established
  or shown unnecessary.
- Three workspaces are still on `vite ^6.0.0` (`packages/browser-runtime/package.json:45`,
  `packages/website/package.json:42`, `examples/browser-sqlite/package.json:24`), which
  is why `pnpm peers check` reports "unmet peer vite: installed 6.4.6, wanted >=7.0.0
  (@blazetrails/actionpack)".
- wrangler 4.171 (bumped in the sweep) brings `@cloudflare/workers-utils@0.62.0`, whose
  peer is `vitest ^4.1.0 || ^5.0.0`; it is unmet on vitest 3 and clears with this story.
- The root config sizes the shared fork pool from root-level settings only, and
  `vitest.dx-tests.config.ts` plus the per-package projects all ride the same major.

## Acceptance criteria

- [ ] `vitest` and `@vitest/coverage-v8` are on 5.x in every workspace that declares
      them, and the published `vitest` peer ranges admit the version CI runs.
- [ ] `vite` is on 8.x everywhere it is declared (the three `^6.0.0` workspaces
      included), and `pnpm peers check` reports no vite or vitest issue.
- [ ] `patches/vite-node@3.2.4.patch` is deleted, with what it fixed either carried to
      the new mechanism or shown no longer needed.
- [ ] `pnpm papers --write` is run and the full CI matrix is green (unit, adapter
      lanes, system tests, examples typecheck, playground).
