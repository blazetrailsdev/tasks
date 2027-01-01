---
title: "ts-api.json is written in one rename, so gates can run side by side"
status: draft
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Running two parity gates at once in one worktree can fail. `pnpm parity:api:calls` regenerates its
artifact, and died while `parity:api:calls:args` and others ran beside it (seen on trails#12171):

    SyntaxError: Expected double-quoted property name in JSON at position 62390125
        at async labelTsApiShapes (packages/parity/lib/api-compare/orchestrate.ts:135)

`ts-api.json` is over 60 MB and is written in place, twice per run: by `extract-ts-api.ts:921`
(`writeFileSync(outputPath, serialized)`; also `:709`), and again by `labelTsApiShapes`
(`orchestrate.ts:141`). A reader in that window parses half a file. Worse, a gate that reads between
the two writes sees a manifest with no `shape` labels and no error.
`packages/parity/lib/write-json-manifest.ts` already stages its files and renames them into place.
trails tooling only; there is no Rails counterpart.

## Acceptance criteria

- `ts-api.json` is written to a temporary file in the same folder and renamed over the target.
- It reaches its final name only after the `shape` labels are on it.
- A test reads the file in a loop while a run rewrites it, and never sees invalid JSON or a missing label.
