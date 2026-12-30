---
title: "extra:tighten rewrites mark files it does not narrow"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra:tighten` rewrites mark files it does not narrow. On main at trails#11989 it prints `narrowed 0 dimension(s)` and still changes 11 files, such as `packages/{flipper,inertia,kaminari,letter-opener,lograge,oauth2,paper-trail,rack-contrib,sanitize,state-machines-diagram,strong-migrations}/parity/extra-surface-internal-mark.json`.

Most differ only in layout. The committed form of `packages/flipper/parity/extra-surface-internal-mark.json` is prettier's `{ "flipper": 0 }`, and the command writes the object over several lines. The pre-commit hook then formats whatever is staged, so the two forms alternate. A PR that tightens one package has to revert the other files by hand, as trails#11989 did.

`guard-extra-surface-mark-against-format-drift` (trails#9111) added a check on `extra-surface-mark.json`; these are the per-package `extra-surface-internal-mark.json` files. The writers are in `packages/parity/lib/api-compare/baseline-json.ts` (`writePackageMarks`).

## Acceptance criteria

- `pnpm parity:api:extra:tighten` on a tree with nothing to narrow leaves `git status` clean.
- A tighten that narrows one package writes only that package's mark files.
- What the command writes is what prettier writes, and a test holds this for a one-key and a several-key mark.
- The other `:tighten` commands that use `writePackageMarks` behave the same.
