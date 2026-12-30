---
title: "Move the six app-parity parsers off TypeScript 5.9.3"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Six files in `packages/app-parity/lib/` parse with TypeScript 5 and share helpers that take nodes, so they move together: `app-compare.ts` (707 lines), `controllers.ts` (259), `extract-cache.ts` (116), `models.ts` (602), `settings.ts` (167) and `write-floors.ts` (84). None creates a program or a type checker. `extract-cache.ts` uses only `ts.version`, as part of a cache key.

`port-parity-parsers-to-ts7-api` moved the first parse-only tools. Most got faster: a full parse is quicker on 7.x even though each file is a request to another process. The times are in RFC 0125, § "Speed of the parse-only parity tools".

`app-parity` is a published package, and `packages/parity` depends on it, so it cannot import `packages/parity/lib/parse-source.ts`. It needs its own copy of those two functions, or the module moves to `app-parity` and `parity` imports it from there.

`app-compare.ts` also imports `test-compare/extract-ts-core.ts`. Check whether nodes cross that import. If they do, `extract-ts-core.ts` moves in this story and not in `port-remaining-parity-parsers-to-ts7-api`.

## Acceptance criteria

- [ ] The six files import nothing from `typescript-5`.
- [ ] The app-parity output for an example app is byte-identical before and after on `main`.
- [ ] The PR body has the median of three runs, before and after. If it is more than 300ms slower, the files stay on `typescript-5` and RFC 0125 records the number.
