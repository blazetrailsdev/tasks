---
title: "Fact index: per-file content-hash shards, with SQLite and sharded JSON measured at true grain"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: index
packages: [parity]
deps:
  - parity-fact-index-ts-facts-from-one-program
  - parity-fact-index-ruby-facts
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Three caches exist today: the mtime-keyed `output/ts-api-cache/<pkg>.json`
(`packages/parity/lib/api-compare/extract-ts-api.ts:146-158`, `:201-220`), the content-keyed shared
cache (`packages/parity/lib/shared-cache.ts`, `CACHE_VERSION` at `:21`, read-set hashing at
`:296-346`), and the Ruby mtime gate. `build-freshness.ts` guards a stale `dist`.

The RFC (§ 2) recommends content-addressed sharded JSON on a coarse-grain spike (full read 477 ms
JSON against 458 ms SQLite; one-package read 201 ms against 93 ms; full write 67 ms against 469 ms)
and names the rule that would flip it.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] A shard is one source file's facts, keyed by the hash of the file's content, its resolved read-set (reusing `shared-cache.ts`'s read-set functions) and the extractor version.
- [ ] Both a sharded-JSON store and a SQLite store are implemented behind one interface, and measured on the real index: cold full write, warm full load, scoped load for `activerecord`, `thor` and `ruby-compat`, a 20-file incremental update, and peak RSS for each.
- [ ] The measurements and the decision are written into the RFC's § 2 table. The decision rule is the RFC's: SQLite only if a scoped single-package load of sharded JSON is more than 2× slower, or a warm full load exceeds 1 s.
- [ ] The losing store is deleted in the same PR.
- [ ] The store lives in the shared cache directory so worktrees share it, and two processes writing the same shard concurrently leave a valid shard (tested).
- [ ] A shard built against a different sibling `dist` has a different key (tested), which is the question `build-freshness.ts` answers today.

## Definition of done

Shipping both stores behind a flag does not close this story.
