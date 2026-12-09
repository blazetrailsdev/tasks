---
title: "Fact index: typed schema and query API, populated from the existing manifests"
status: in-progress
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: index
packages: [parity]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11295
claim: "2026-12-09T13:59:29Z"
assignee: "parity-baseline-wall-time-and-memory"
blocked-by: null
closed-reason: null
---

## Context

Gates read `ts-api.json` (114.6 MB) and `rails-api.json` (47.1 MB) directly; 36 non-test modules
under `packages/parity/lib` name one of them. The shapes they read are declared piecemeal
(`packages/parity/lib/types.ts`, `packages/parity/lib/api-compare/extractor-schema.ts`, and local
interfaces such as `TsApi` in `lint-call-args.ts` and `ApiManifest` in `lint-call-mismatches.ts`).

This story defines the index (RFC § 1) and builds it from the manifests the old extractors already
write, so gates can be ported before the new extraction exists.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `packages/parity/lib/engine/index/` declares the fact kinds `class`, `member`, `call`, `callArgs`, `tag`, `arm`, `receipt` and `test`, each row carrying `side` (`ruby` or `ts`), `package`, `file` and a line.
- [ ] A `Finding` type with a stable id built from `gate`, `package`, `file`, `subject` and `kind`.
- [ ] A query API covering at least: members of a file, calls and call arguments of a member, tags in a package or file, the Ruby file a TS file pairs with, and the include graph.
- [ ] An adapter builds an index from an existing `ts-api.json` and `rails-api.json` pair, read once.
- [ ] Unit tests build a small index by hand and through the adapter from a fixture config root (the one `packages/parity/test/fixtures/parity-config` already provides) and assert the queries.
- [ ] Nothing outside `lib/engine/` imports from it.

## Definition of done

A type that is `unknown` or an index signature where the manifest has a known shape does not close this story.
