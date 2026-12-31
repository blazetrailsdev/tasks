---
title: "Readiness and plan look each name up once"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: app-tooling
packages: [app-parity]
deps: [app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

A warm `--readiness` parses no Ruby file and takes as long as a cold one, because the time
is in the lookups:

- `Resolver.constant` (`packages/app-parity/lib/readiness.ts:267`) and `#lookup` (`:277`)
  walk the ancestors again for each call site.
- Each call finds its row with a linear `find` over the rows so far (`:497`).
- `isOutgrown` (`packages/app-parity/lib/scaffold.ts:458`) scans every method of the app
  for each method. `plan` and `scaffold` both run it.

In an experiment on a large app, caching `constant` and `find` and indexing the rows
halved a warm run, with the same JSON and about a fifth more memory.

## Acceptance criteria

- [ ] `constant` and `find` keep their results for the life of a `Resolver`, and the rows
      are looked up by key.
- [ ] `isOutgrown` reads an index by method name, built once.
- [ ] The JSON of `--readiness` and the output of `plan` and `scaffold` are the same
      before and after, on the fixtures and on writebook.
- [ ] The PR states the time of a warm `--readiness` and of `plan` before and after, on
      generated apps of two sizes. Four times the app takes no more than five times as
      long.
