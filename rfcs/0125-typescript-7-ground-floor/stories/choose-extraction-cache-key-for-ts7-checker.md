---
title: "Choose an extraction cache key that works without the TypeScript 5 checker"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/consulted-declarations.ts` learns which files the type checker read. `recordConsulted` (line 68) replaces `program.getResolvedModule` and `program.getSourceFile`, and puts a getter on each source file's `locals`, before it creates the TypeScript 5 checker. `extract-ts-api.ts` (`extractPackage`, line 960) stores that list in each cache entry, and `currentInputs` (line 288) re-extracts a package only when a consulted file changed.

None of this works on TypeScript 7. The checker runs in another process and has no hook that reports what it reads. This is the one part of the extractor that TypeScript 7.1 has no API for (RFC 0125, § "Speed of the parity type-checker tools"), so it has to be settled before the files move.

The simple replacement is to key a package on every file in its program. That re-extracts more often, but the whole of `activerecord`'s compiler work is about 40% faster on 7.x.

## Acceptance criteria

- [ ] Over the last 100 merged PRs on `main`, the number of packages re-extracted is measured both ways: keyed on consulted files, and keyed on every file in the program.
- [ ] The key the 7.x port will use is chosen from those numbers and recorded in RFC 0125.
- [ ] If the choice is to key on every file, `recordConsulted` and the code only it needs are deleted while the extractor is still on TypeScript 5. `ts-api.json` is byte-identical before and after.
