---
title: "Generator templates follow the workspace's dependency versions"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: toolchain
packages: ["trailties", "activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11671
claim: "2026-12-21T13:50:56Z"
assignee: "generator-templates-follow-the-workspace-dependency-versions"
blocked-by: null
closed-reason: null
---

## Context

Two generators write a `package.json` whose version ranges are string literals in
trails source, so `pnpm outdated` never reports them and they drift from the
workspace:

- `packages/trailties/lib/generators/trails/app/templates/package.json.tt:35-48`:
  `typescript ^5.8.0` (the workspace compiles on 7.1), `vite ^7.0.0`,
  `vitest ^3.0.0`, `@eslint/js ^10.0.1`, `eslint ^10.0.3`,
  `eslint-config-prettier 10.1.8`, `prettier 3.8.1`, `typescript-eslint ^8.57.0`.
  Its `@types/node` was `^22.0.0` until trails#11286.
- `packages/activerecord-cli/lib/init.ts:70-85`: `better-sqlite3 ^13.0.3`,
  `pg ^8.19.0`, `mysql2 ^3.18.2`, `tsx ^4.20.0`. Its `@types/node` was `^25.3.5`
  until trails#11286, asserted literally at `test/init.test.ts:100`.

The reviewer of trails#11286 found the two `@types/node` literals by hand after
every workspace manifest had moved.

## Acceptance criteria

- [ ] Every range a generator writes is either read from the workspace's own
      manifests at build time, or held equal to them by a test that fails when a
      workspace manifest moves and the template does not.
- [ ] The app template's `typescript` range matches the compiler trails supports
      (coordinate with the `typescript-7-ground-floor` RFC rather than guessing a
      range here).
- [ ] The automation plan (`plan-upgrade-automation-for-npm-and-upstream-ruby`)
      names generator templates as a place a bump must reach.
