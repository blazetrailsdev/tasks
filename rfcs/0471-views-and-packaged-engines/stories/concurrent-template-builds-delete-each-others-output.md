---
title: "Two template builds in one worktree delete each other's output"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "concurrent-template-builds-delete-each-others-output"
blocked-by: null
closed-reason: null
---

## Context

Two commands that build templates in one worktree at the same time break each other. On
trails#11938, `pnpm vitest run` (its isolation setup runs `scripts/build-templates.mjs`) ran beside
`pnpm parity:changed --full` (which builds a stale `dist` first). Both failed:

```text
Error: scripts/build-templates.mjs failed, so no isolated test ran
trails-tsc-views: ENOENT: ... open 'packages/devise-i18n/dist/.trails/.views-46hVau/.../new.html.tse.js.map'
trails-tsc-views: ENOENT: ... scandir 'packages/devise/dist/.trails/views'
build failed: packages/devise-i18n build:templates
```

Each `build:templates` script starts with `rm -rf dist/app/views dist/.trails .trails`
(`packages/devise/package.json:37`, also `devise-i18n` and `devise-invitable`), so the second build
deletes the stage directory the first is writing (`packages/trails-tsc/lib/build-views.ts:102`).
`runCached` (`scripts/build-templates.mjs:311`) removes the stamp and runs the step with no lock.
Vitest then reports `Test Files  no tests`.

`build-templates-atomic-write` (done, trails#10196) made single template writes atomic. It does not
cover a second build that deletes the directory.

## Acceptance criteria

- [ ] Two `node scripts/build-templates.mjs` runs started together in one worktree on a stale `dist`
      both exit 0 and leave the same output as one run.
- [ ] A run that waits for another reuses its result when the inputs match, not a second build.
- [ ] A run that is killed does not block the next one.
- [ ] A test starts two runs at once and fails on the current code.
