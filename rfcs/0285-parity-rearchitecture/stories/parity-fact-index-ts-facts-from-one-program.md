---
title: "Fact index: the TypeScript side is extracted once, from one program"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: index
packages: [parity]
deps:
  - parity-fact-index-schema-and-query-api
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Five modules build a TypeScript program: the extractor (`packages/parity/lib/api-compare/extract-ts-api.ts:776`)
and `lint-calls.ts:84`, `lint-deps.ts:310`, `packages/parity/lib/ruby-compat-native.ts:85` and
`ruby-compat-native-forms.ts:67`. Eleven modules parse source files ad hoc with `createSourceFile`.
The extractor already runs packages in worker threads (`extract-ts-api-worker.mjs`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `lib/engine/extract/ts.ts` produces the TS facts of the index directly, one program per run (or one per worker, as today), reusing the extractor's visitor functions by import rather than by copy.
- [ ] The facts it emits equal, row for row, the facts the manifest adapter derives from `ts-api.json` on the same tree; a test asserts this on the fixture config root, and a script asserts it on the full repo.
- [ ] The extraction also emits the facts the four extra-program gates need (resolved callee symbols for `lint-calls`, the import and dependency edges for `lint-deps`, the native-form sites for the two `ruby-compat-native` gates), so no gate needs a checker.
- [ ] `extract-ts-api.ts` and `ts-api.json` are unchanged.

## Definition of done

A second `createProgram` call anywhere under `lib/engine/` outside `extract/` does not close this story.

## Notes

The compiler is TypeScript 7.1; package code reaches it through `typescript/*`, and the classic API survives only as `typescript-5`. Check which one each existing visitor uses before sharing it.
