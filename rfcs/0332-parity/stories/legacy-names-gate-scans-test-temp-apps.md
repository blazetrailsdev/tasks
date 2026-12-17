---
title: "legacy-names gate scans temp apps that running tests delete"
status: draft
updated: 2026-12-17
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` fails its `legacy` unit when isolated trailties tests run in the same worktree. Seen twice while working trails#11535:

    legacy compare-script spellings: ENOENT: no such file or directory, open '<worktree>/tmp/dBfS0Kq/app/.github/dependabot.yml'
    legacy compare-script spellings: ENOENT: no such file or directory, scandir '<worktree>/tmp-encrypted-slOMSD'

The tests build apps in `tmp/d*` and `tmp-encrypted-*` at the worktree root and delete them. `walk` in `packages/parity/lib/legacy-script-names.ts:157` lists those directories, and `:186` reads each file, after the test may have removed it. The run passes once the tests have finished.

`legacy-names-gate-races-manifest-temp-files` (done) excluded only the `*.<n>.tmp.json` staging files (`STAGING_FILE`, `:94`). `tmp/` is gitignored; `tmp-encrypted-*` is not. No Rails counterpart: this is parity tooling.

## Acceptance criteria

- [ ] The scan does not enter the root `tmp/` or a root `tmp-encrypted-*` directory.
- [ ] A missing file anywhere else still raises.
- [ ] A test covers a tree holding both directories, and fails without the fix.
