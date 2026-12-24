---
title: "redis: port Redis::XXH3 with xxh3 and digest-consistency tests"
status: in-progress
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: redis-api
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11802
claim: "2026-12-24T15:14:31Z"
assignee: "redis-xxh3-and-digest-consistency"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/lib/redis/xxh3.rb` (pure-Ruby XXH3-64, 25 members) has no TS counterpart. `pnpm parity:api --package redis --missing` lists all of `xxh3.rb → xxh3.ts`: hexdigest, hash64, read_le32, read_le64, rotl64, swap64, mul128_fold64, xorshift64, avalanche, avalanche64, rrmxmx, len_0to16_64b, len_1to3_64b, len_4to8_64b, len_9to16_64b, mix16b, len_17to128_64b, len_129to240_64b, hash_long_64b, hash_long_internal_loop, accumulate, accumulate_512, scramble_acc, finalize_long_64b, merge_accs.

Use `BigInt` for the 64-bit arithmetic. `digest_consistency_test.rb` checks the local digest against the server's `DIGEST`. The `redis:7` CI service lacks `DIGEST`, so that test gets a version-gated skip through `omitVersion`.

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/xxh3_test.rb` — 7 missing
- `vendor/redis/v6.1.1/test/redis/digest_consistency_test.rb` — 8 missing

## Acceptance criteria

- [ ] Port `Redis::XXH3` to `packages/redis/lib/xxh3.ts` and drop `xxh3.rb` from `pnpm parity:api --package redis --missing`.
- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
