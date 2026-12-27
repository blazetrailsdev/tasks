---
title: "parity:api:sends walks gitignored .trails output and fails when a view build removes it"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while checking trails#11932 (2026-12-27). `pnpm parity:changed` failed once, with
nothing wrong in the diff:

```text
repo-wide: parity:api:sends failed
    Error: ENOENT: no such file or directory, open '.../packages/inertia/.trails/.views-Jk8mB3/inertia.html.tse.ts'
```

A rerun passed. The gate counts two different sets of files:

- `listSources` (`packages/parity/lib/send-count.ts:72-84`) walks the working tree with
  `fs.readdir` and skips only `node_modules` and `dist`. It descends into the gitignored
  `.trails/` (`.gitignore:39`).
- `measureAt` (`packages/parity/lib/send-count.ts:104`) counts the base with `git grep` at
  a ref, so it sees tracked files only.

`buildViews` (`packages/trails-tsc/lib/build-views.ts:102`) stages its output in
`.trails/.views-XXXXXX` and removes it when done. A view build that runs beside the gate
deletes a file between the walk and `measure`'s `readFile`. A compiled view that did hold
an `rbFSend` literal would also count as new, since the base can never contain it.

## Acceptance criteria

- `measure` counts only files git does not ignore, so both sides of the comparison read
  the same population. An untracked, unignored source file still counts.
- A test puts a `.ts` file with a matching line under an ignored `.trails/` directory and
  shows that it is not counted; the test fails on the current code.
- Any other `packages/parity` gate that walks the tree this way is fixed or listed here.
