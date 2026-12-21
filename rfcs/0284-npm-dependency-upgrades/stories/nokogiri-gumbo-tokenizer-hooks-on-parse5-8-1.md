---
title: "Make nokogiri's gumbo tokenizer hooks work on parse5 8.1"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: runtime-libs
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11667
claim: "2026-12-21T14:21:53Z"
assignee: "nokogiri-html5-node-is-a-prepended-module-over-a-tree-agnostic-xml-node"
blocked-by: null
closed-reason: null
---

## Context

`packages/nokogiri/lib/gumbo.ts` reproduces gumbo's error positions by reaching
into parse5's tokenizer internals: it wraps `tokenizer._emitChars` (`:683-688`)
and `tokenizer._startCharacterReference` (`:689-694`), reads
`tokenizer["currentCharacterToken"]` (`:618`, `:691`, `:698`) and
`tokenizer.preprocessor.offset` (`:641`, `:678`, `:702`).

parse5 8.1.1 changed those internals. With it installed (which `^8.0.0` allowed, so
a fresh install of the published package got it), 20 tests under
`packages/nokogiri/test/html5` fail with
`TypeError: Cannot read properties of undefined (reading 'length')` at
`gumbo.ts:692` (called from parse5's `Tokenizer._stateData`,
`dist/tokenizer/index.js:1049`) and `(reading 'slice')` at `gumbo.ts:655`
(`addCharacterErrors`): `gumbo-errors.trails.test.ts` (7), `test-api.test.ts` (9),
`test-serialize.test.ts` (3), `test-nokogumbo.test.ts` (1).

The 2026-12-08 dependency sweep therefore narrowed `packages/nokogiri/package.json:31`
to `parse5 ~8.0.0` (locked 8.0.1), so consumers resolve the version CI tests.

## Acceptance criteria

- [ ] `gumbo.ts`'s tokenizer hooks work against parse5 8.1.x: every test under
      `packages/nokogiri/test/html5` passes with 8.1.1 installed.
- [ ] `packages/nokogiri/package.json` declares a range that includes 8.1.x and
      excludes any version the hooks do not work on.
- [ ] `pnpm papers --write` is run (parse5 8.1 moves `entities` to 9.0.0).
