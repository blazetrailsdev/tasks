---
title: "parity-config-type-checks-without-optional-peers"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

An app that installs `@blazetrails/app-parity` without its optional peers cannot type-check a `parity.config.ts` that imports `defineParityConfig`, as `packages/app-parity/README.md:23` shows. `tsc` reports two TS2307 errors, for `@blazetrails/activerecord-cli/schema-ts-parser` (`packages/app-parity/lib/sibling.ts:55`) and `@blazetrails/activesupport` (`sibling.ts:70`).

The package ships its TypeScript source, and `skipLibCheck` does not skip `.ts` files. `config.ts:1` imports types from `levels.ts`, whose line 2 imports `File` from `sibling.ts`, which also holds the loaders typed by the two optional peers. With both peers installed the app compiles (trails#11994, found in its review).

`scripts/package-size/consumer-types.ts` does not catch this: in the workspace every optional peer is installed.

## Acceptance criteria

- With only `@blazetrails/app-parity`, `@blazetrails/ruby-compat` and `@types/node` installed, a `parity.config.ts` that imports `defineParityConfig` compiles under `strict`. One way: move `loadSchemaTsParser`, `schemaTsParserSource` and `loadActiveSupport` out of `sibling.ts`, into a module that `config.ts` does not reach.
- A test fails when a file that `lib/config.ts` reaches by relative import names an optional peer.
- No change at run time.
