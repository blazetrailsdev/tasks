---
title: "The ruby-compat dispatch bench is a checked-in script"
status: in-progress
updated: 2026-12-01
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [scripts, ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10991
claim: "2026-12-01T22:48:51Z"
assignee: "boot-graph-ratchets-largest-cycle-and-subpath-closures"
blocked-by: null
closed-reason: null
---

## Context

This RFC's figures came from an ad-hoc script run against `packages/ruby-compat/dist` during the 2026-12-01 audit. Every dispatch story here promises a before and after figure, so the script has to be in the repo and give the same rows.

`scripts/bench/activerecord-load-records.mts` is the existing shape for a bench outside vitest (a vitest transform inflates a microbenchmark).

## Acceptance criteria

- [ ] `scripts/bench/ruby-compat-dispatch.mts` imports from the built `packages/ruby-compat/dist` and prints one row per case in this RFC's README table, plus the native comparison beside it.
- [ ] Method: 200,000 warm-up calls, then the best of 5 timed runs of at least 2,000,000 calls per case (fewer for a case over 1 µs), reported in ns per call, with a loop-floor row.
- [ ] Cases cover: `rbFSend` to a method, a getter, a writer, a String table name, an Array table name and `first`; `rbObjRespondTo` hit and miss on an instance, a String, an Array and a plain object, warm and after `rbClearMethodCache()`; `rbObjClass`; `rbObjIsKindOf`; `rbEqual` hit and miss on strings, numbers and objects; `isNil`; `upcase`; `rbObjDup` of a three-ivar instance and of a plain six-field object; `extend` on a fresh object; `rbCallSuper`.
- [ ] `scripts/bench/README.md` (or the script's header) says how to run it and that it needs `pnpm build`.
- [ ] The script's output on the PR's base commit is pasted in the PR body.
