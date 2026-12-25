---
title: "The gates that build their own TypeScript program share one, or a measurement says why not"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: stack
packages: [parity]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11832
claim: "2026-12-25T00:14:33Z"
assignee: "parity-perf-measure-after-11780"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/extract-ts-api.ts` builds a TypeScript program for the extraction.
Four more modules call `createProgram`: `lint-calls.ts`, `lint-deps.ts`, `ruby-compat-native.ts` and
`ruby-compat-native-forms.ts`. The dropped engine was going to replace these with one extraction.
This story takes that part of it in place.

RFC 0392 has already put seven post-compare gates in one process with one manifest load
(`api-compare/post-compare-gates.ts`), and caches the extraction, so the gain may now be small.

## Acceptance criteria

- [ ] The PR body gives, for each of the four, the time spent creating its program in a full run, cold and warm.
- [ ] Where sharing saves at least 20 seconds of a full run's wall time, the modules share one program or read what the extractor already recorded. Below that, the story closes with the numbers and no code change.
- [ ] Every gate reports the same findings before and after on `main`, on the full run and on one scoped run.
