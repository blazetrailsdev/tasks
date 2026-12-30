---
title: "eslint-cache key reds with ENOENT when it races a manifest's temp file"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`Rails API/Test Comparison` reds at the `Rails-private JSDoc lint` step when
`eslint-cache.ts` computes its key while another background gate is writing a
manifest. Seen on trails#11973, run 52233565545, job 161527055041:

    [Error: ENOENT: no such file or directory, open
    '.../packages/parity/eslint/rails-test-names.json.1.tmp.json']
    [bg-gates] rails-private: exit 1

- `packages/parity/lib/write-json-manifest.ts:65`: `tempPathFor` stages each
  manifest as `<outPath>.<n>.tmp.json`, and `commit` renames it over its target.
- `packages/parity/lib/eslint-cache.ts:69`: `cacheKey` lists `packages/parity/eslint`
  with `git ls-files --others --exclude-standard`, stats each file, then reads it in
  `contentFingerprint` (`shared-cache.ts:87`). `.gitignore` names the manifest and
  not its staging file, so the staging file is listed as an input.
- `.github/workflows/ci.yml:2757` starts `rails-private` after `privates-manifest`
  only, so it runs beside `test-names-manifest` (`:2756`).

A staging file that is present at the stat and renamed before the read raises
ENOENT. One that survives the read puts a passing file into the cache key.
trails#11392 fixed the same race in the legacy-names scan
(`packages/parity/lib/legacy-script-names.ts:95` `STAGING_FILE`).

## Acceptance criteria

- [ ] `cacheKey` leaves out `write-json-manifest`'s `*.<n>.tmp.json` staging files,
      by one definition shared with `legacy-script-names.ts`.
- [ ] A missing file that is not a staging file still raises.
- [ ] A test covers a tree holding a staging file, and fails without the fix.
