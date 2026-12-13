---
title: "legacy-names gate reds with ENOENT when it races a manifest's temp file"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

The `Rails API/Test Comparison (scoped)` job reds when the legacy-names gate
scans the tree while another background gate is writing a manifest. Seen on
trails#11375, run 48972710989, job 150627177146:

    legacy compare-script spellings: ENOENT: no such file or directory, open
    '.../packages/parity/eslint/rails-private-methods.json.1.tmp.json'

- `packages/parity/lib/legacy-script-names.ts:154-182`: `walk` lists every file
  with `readdir`, then `findLegacyScriptNames` reads each with `readFile`.
- `packages/parity/lib/write-json-manifest.ts:65`: `tempPathFor` stages each
  manifest as a sibling `<outPath>.<n>.tmp.json`, and `commit` renames it over
  its target after prettier runs.
- `.github/workflows/ci.yml:2367` starts `legacy-names` as a background gate
  beside the gates that write those manifests.

A temp file listed before the rename and read after it raises ENOENT. The same
job's second legacy-names run passed, and the PR touched none of these files.

## Acceptance criteria

- [ ] The legacy-names scan does not read `write-json-manifest`'s
      `*.<n>.tmp.json` staging files, so a concurrent manifest write cannot red it.
- [ ] A missing file that is not one of those staging files still raises.
- [ ] A test covers a tree holding a staging file, and fails without the fix.
