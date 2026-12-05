---
title: "registerDirOfKey reads the loaded config, not trails' parityConfig"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11171
claim: "2026-12-05T22:15:16Z"
assignee: "compare-callees-take-loaded-conventions"
blocked-by: null
closed-reason: null
---

## Context

trails#11156 made `registerDirFor`, `listRegisterFiles`, `loadSplitBaseline`/`writeSplitBaseline` and `loadMarks`/`writeMarks` take a `root`, but `registerDirOfKey` (`packages/parity/lib/api-compare/baseline-json.ts:59-63`) still reads trails' module-level `parityConfig`. Under another checkout's config (`orchestrate.ts#main` foreign-root branch), a multi-register run resolves a shard's home from trails' packages, not the loaded config's.

## Acceptance criteria

- `registerDirOfKey(key, config)` takes the loaded `ParityConfig`; `registerDirFor` and its callers pass the loaded config through alongside `root`.
- No reader in `baseline-json.ts` imports trails' `parityConfig`.
- A test with a mocked foreign config whose `rubyNamespaces` differ from trails' resolves the foreign package's register dir.
