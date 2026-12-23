---
title: "The legacy-names gate does not fail on a file deleted while it scans"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11753
claim: "2026-12-23T12:04:33Z"
assignee: "legacy-names-gate-tolerates-files-deleted-mid-scan"
blocked-by: null
closed-reason: null
---

## Context

`findLegacyScriptNames` (`packages/parity/lib/legacy-script-names.ts:178`) walks the whole tree, then reads each file (`:186`) with no allowance for one removed in between. While a vitest run was going in the same worktree, `parity:changed` failed its `legacy` gate with:

```text
legacy compare-script spellings: ENOENT: no such file or directory, open '.../packages/actionview/test-fixtures/precompiled/.trails/.views-B7ElRd/greetings/banner.html.ts'
```

The rerun passed. `legacy-names-gate-races-manifest-temp-files` (trails#11392) fixed only the staging files `STAGING_FILE` matches. `parity:changed` charges a failure of this gate to the first unit it runs, so the race voids that unit's pass.

## Acceptance criteria

- [ ] The gate reads only files git tracks or would track, or otherwise cannot fail on a file or directory deleted during the walk or the read.
- [ ] A test deletes a listed file before it is read and gets no error.
- [ ] An untracked, unignored file with a retired spelling is still reported.
