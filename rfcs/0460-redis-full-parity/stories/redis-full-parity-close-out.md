---
title: "redis: turn on the 100% parity gate"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-close
packages: ["redis"]
deps:
  [
    "redis-subscribed-client-read-slices-and-connection-drivers",
    "redis-server-and-function-commands",
    "redis-lint-json-array-object-and-string-tests",
    "redis-commands-vector-sets-module",
    "redis-lint-streams-range-and-read-tests",
    "redis-lint-streams-consumer-group-tests",
    "redis-lint-search-aggregate-dictionary-and-field-tests",
    "redis-lint-search-hybrid-and-vector-tests",
    "redis-lint-hashes-tests",
    "redis-lint-lists-tests",
    "redis-lint-sets-tests",
    "redis-lint-sorted-sets-range-and-store-tests",
    "redis-lint-strings-counter-bit-and-multi-key-tests",
  ]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Final story: it depends on every story that ends a chain. `{ "complete": true }` in
`packages/redis/parity/parity-ratchet.json` turns the baseline into the 100% gate
(`packages/parity/lib/test-compare/package-ratchet.ts`), as `packages/trailties/parity/parity-ratchet.json` does.

## Acceptance criteria

- [ ] `pnpm parity:api --package redis --missing --arity --inheritance` reports 2244/2244 methods and 44/44 files.
- [ ] `pnpm parity:test --package redis --missing` reports 0 missing of 2,182, with 65/65 files and the five permanent skips the gem's Ractor, `fork` and frozen-String tests carry.
- [ ] `packages/redis/parity/parity-ratchet.json` is `{ "complete": true }` and its gate passes in CI.
- [ ] No `CONVERGEABLE` receipt in `packages/redis` names a closed story.

## Notes

The complete gate also requires arity to match. The three redis arity rows (`_client` twice, `Future#_set`) are comparer mispairings owned by `converge-arity-mismatches-the-gate-seeded` (RFC 0423). If that story is still open, fix the pairing here.
