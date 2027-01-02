---
title: "Parity manifest staging files are unique per process"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

`tempPathFor` (`packages/parity/lib/write-json-manifest.ts:67`) names a staging file `<outPath>.<n>.tmp.json`, where `n` counts from 1 in each process. Two parity commands running at once pick the same names, and one renames the other's file away.

Seen on trails#12141: with `parity:api:calls`, `parity:api:calls:args` and `parity:api:naming-shape` started together, `parity:api:calls` exited 2 with `ENOENT: no such file or directory, rename '…/rails-deprecated-methods.json.1.tmp.json'` from `commit` (line 101). Alone, it passed. A process could also commit bytes the other one staged.

## Acceptance criteria

- [ ] The staging name differs between processes as well as between writes in one process.
- [ ] `STAGING_FILE` (line 66) matches the new name, and its users still skip staging files.
- [ ] A test runs two processes that commit the same manifest at once. Both exit 0, and no staging file is left.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`tempPathFor` (`packages/parity/lib/write-json-manifest.ts:68`) still counts from 1 in each process.
