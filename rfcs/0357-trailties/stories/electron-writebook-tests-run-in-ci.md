---
title: "electron-writebook-tests-run-in-ci"
status: draft
updated: 2026-12-14
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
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

No CI job runs `examples/electron-writebook`'s tests. `.github/workflows/ci.yml` has `chat-tests` and `chat-system-tests` for `examples/chat`, and only type checks Writebook (`scripts/examples-typecheck.sh`). On main before trails#11441, `test/lib/redis-cache-store.test.ts` had been failing unnoticed because it called `ConnectionPool#use`, which does not exist.

The root vitest project `other` also matches the files (`vitest.config.ts`, `examples/*/test/**/*.test.ts`), but no job runs it for them. From the repo root they fail to load with "cannot load such file -- bcrypt", with or without trails#11441's Vite change. They pass through the app's own `vitest.config.ts`, which sets `fileParallelism: false`.

## Acceptance criteria

- CI runs `pnpm test` in `examples/electron-writebook` when the app or the packages it uses change, as `chat-tests` does, after `TRAILS_ENV=test bin/trails db:prepare`.
- CI runs its three system tests as `chat-system-tests` does, or the story records why not.
- The root `other` project no longer matches files it cannot run.
