---
title: "staged-hook-regenerates-app-gem-tables"
status: draft
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`sourceDir` (`packages/parity/lib/staged.ts`) maps a staged module to its package only under `packages/<dir>/lib/` or a one-gem root. The gems in `APP_GEM_ROOTS` (`packages/parity/lib/api-compare/config.ts`: `kredis`, `platform-agent`, `surfguard`) sit under `examples/chat/packages/<dir>`, so a commit that adds a class to one regenerates neither its constant tables nor its `parity/constant-residue.json`. CI's class-path gate then reds. This was so before the record moved into each package (trails#11984).

## Acceptance criteria

- A commit that adds or removes a class, constant or module in an `APP_GEM_ROOTS` gem regenerates and stages that gem's tables and record.
- `sourceTree` and `toStage` name the same directory `packageDirPath` does.
- `packages/parity/test/staged.test.ts` covers a `kredis` module.
