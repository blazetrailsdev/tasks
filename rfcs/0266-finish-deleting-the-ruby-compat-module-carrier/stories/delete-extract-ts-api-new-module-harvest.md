---
title: "delete-extract-ts-api-new-module-harvest"
status: in-progress
updated: 2026-12-07
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11225
claim: "2026-12-07T13:35:06Z"
assignee: "delete-extract-ts-api-new-module-harvest"
blocked-by: null
closed-reason: null
---

## Context

trails#11215 deleted ruby-compat's `Module` carrier class. `packages/parity/lib/api-compare/extract-ts-api.ts` still harvests members from `new Module(...)` expressions (the block documented at ~5080, its implementation through ~5340, and its use at ~5784). No `new Module` site remains in package code, so this extraction looks dead. Raised in review of trails#11223.

## Acceptance criteria

- Confirm no package source contains a `new Module(` expression from `@blazetrails/ruby-compat` / `@blazetrails/activesupport`.
- Delete the `new Module` harvesting from `extract-ts-api.ts`.
- `pnpm parity:api` output is unchanged.
