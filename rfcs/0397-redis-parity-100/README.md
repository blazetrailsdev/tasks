---
rfc: "0397-redis-parity-100"
title: "redis: port the rest of redis-rb to 100% parity"
status: active
created: 2026-12-19
updated: 2026-12-19
owner: "@deanmarano"
packages:
  - "redis"
clusters:
  - redis-api
  - redis-tests
priority: 3
---

# RFC 0397 — redis: port the rest of redis-rb to 100% parity

## Summary

Split out of 0396-package-parity-true-up on 2026-12-19. That RFC framed redis as
a true-up — a package that had reached 100% and drifted — and cut its gap into
19-member / 30-test slices. redis never reached 100%: on trails `origin/main`
`cecb4e18b0` (2026-12-20) it reads **65.4% API (1465/2241)** and **14.6% tests
(115/790)**. This RFC ports the rest, one subsystem per story, source and tests
in the same PR.

## Motivation

The slice-cut stories were not workable for a first port:

- Slices of one subsystem (eight `pipeline.rb` parts, eight `redis.rb` parts)
  made several agents build the same foundation, and trails#11633 (the command
  modules) emptied most of them at once.
- Test stories said "fix source where the ported test fails" for features that
  did not exist yet, with no deps on the API work.
- Nothing owned the shared test harness (`helper.rb`, `redis_mock`, version
  gates) that most Ruby test files need.

On 2026-12-20 the 46 open slice stories were closed as superseded and the gap
re-cut as below.

## Design

Measured on a clean `pnpm build` of trails `cecb4e18b0` with
`pnpm parity:api --package redis --missing --arity --inheritance` and
`pnpm parity:test --package redis --missing`.

**Already at 100% API:** client, hash_ring, errors, keyspace_notifications/\*,
and every command module except those listed under "owned elsewhere".

**Gap this RFC owns:**

- API: `xxh3.rb` (25), `lib_identity.rb` (6), the `Redis::Distributed` copies of
  arrays/bitmaps/bless/geo/hll (about 40).
- Tests: about 500 across 45 Ruby test files. Most files are entirely unported.
  Tests from `Lint::*` mixins are not counted per including file.

**Shape of each story:** one subsystem or one coherent group of test files.
Source and tests land together. Each story names its Ruby files and missing
counts; `parity:test --missing` gives the exact names. Tests that cannot run on
Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a
`docs/porting/runtime-facts.md` reason, which counts as done.

**Harness first:** `redis-test-helper-harness` ports `test/helper.rb`
(`Helper::Generic`/`Client`/`Distributed`) and `test/support/redis_mock.rb`.
Every test-porting story depends on it.

### Gap owned by open stories elsewhere (RFC 0373-redis)

| Gap                                                                                                                                                                    | Owner                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `commands/modules/json.rb` + JSON in `commands`/`redis`/`pipeline`/`distributed`; `modules/commands_on_json_test.rb` (9), `distributed/commands_on_json_test.rb` (1)   | redis-commands-json-module                                            |
| `commands/modules/search/*` (261); `modules/search_offline_test.rb` (80)                                                                                               | redis-commands-search-module                                          |
| `commands/streams.rb` (21), `_xread`; `redis/commands_on_streams_test.rb` (2)                                                                                          | redis-commands-streams-module                                         |
| `commands/vector_sets.rb` (13); `redis/commands_on_vector_sets_test.rb` (1)                                                                                            | redis-commands-vector-sets-module                                     |
| `commands/server.rb` (12), `scripting.rb#function`, hotkeys/waitaof; `remote_server_control_commands_test.rb` (34 + 8), `persistence_control_commands_test.rb` (3 + 3) | redis-server-and-function-commands                                    |
| `lmovem`/`blmovem`/`zmove`/`bzmove`/`zmovemember`                                                                                                                      | redis-multi-element-move-commands                                     |
| `subscribe.rb` (3), `Client < RedisClient` inheritance                                                                                                                 | port-redis-client-and-rebase-redis-on-it (0000-redis-client-gem-port) |

The JSON/search/streams/vector/server members appear four times in the API
report (once each in `commands.rb`, `redis.rb`, `pipeline.rb`, `distributed.rb`).
That is why those files read about 72% even though their own command modules
are at 100%.

## Non-goals

- Re-cutting the RFC 0373 stories listed above.
- Any package other than redis.

## Alternatives considered

- Keep the slice cut: rejected (see Motivation).
- Split API and tests into separate stories: rejected; a test story with no
  source to test is not workable, and one PR per subsystem stays under the
  LOC budget.

## Rollout

1. `redis-test-helper-harness`.
2. Everything else, in parallel: the stories touch disjoint test files.
   `redis-api-lib-identity` also waits on `port-redis-client-and-rebase-redis-on-it`.
   Some tests in `redis-sorting-blocking-value-types-tests` and
   `redis-scripting-tests` wait on the 0373 move/function stories and may skip
   until those land.
3. `redis-ruby-runtime-and-ssl-tests` and `redis-sentinel-tests` decide whether
   to extend the CI Redis lane (TLS, sentinels) or skip with reasons.

## Verification

- Each story's AC: its files no longer appear in `--missing`, or carry
  `PERMANENT-SKIP` reasons.
- RFC done: with the 0373 stories above, trailmap shows redis at 100% API and
  100% tests.

## Open questions

- CI topology: whether the `actioncable-redis-tests` lane grows a Redis ≥ 8.12
  image (AR\*, BLESS, DIGEST), a TLS port and sentinels, or those tests skip.
  This is decided in the stories that need it.

## Stories

| Story                                                                                                                           | Scope                                                                      | Deps                                              | Est LOC |
| ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------- | ------- |
| [redis-test-helper-harness](stories/redis-test-helper-harness.md)                                                               | Port `helper.rb` / `redis_mock` / version gates (+helper_test 1)           | —                                                 | 350     |
| [redis-xxh3-and-digest-consistency](stories/redis-xxh3-and-digest-consistency.md)                                               | `Redis::XXH3` (25 API) + xxh3 7 + digest_consistency 8                     | harness                                           | 450     |
| [redis-api-lib-identity](stories/redis-api-lib-identity.md)                                                                     | `Redis::LibIdentity` (6 API) + 9 lib-name internals tests                  | harness, port-redis-client-and-rebase-redis-on-it | 350     |
| [redis-api-distributed-bitmaps-geo-arrays-bless](stories/redis-api-distributed-bitmaps-geo-arrays-bless.md)                     | Distributed arrays/bitmaps/bless/geo/hll API + distributed geo 11, bless 3 | harness                                           | 450     |
| [redis-port-commands-on-arrays-and-bless-tests](stories/redis-port-commands-on-arrays-and-bless-tests.md)                       | arrays + bless tests; CI Redis ≥ 8.12                                      | —                                                 | 600     |
| [redis-internals-resp2-fallback-and-core](stories/redis-internals-resp2-fallback-and-core.md)                                   | internals_test 13                                                          | harness                                           | 400     |
| [redis-internals-connection-and-retries](stories/redis-internals-connection-and-retries.md)                                     | internals_test 20                                                          | harness                                           | 450     |
| [redis-connection-and-connection-handling-tests](stories/redis-connection-and-connection-handling-tests.md)                     | connection 11, connection_handling 14                                      | harness                                           | 400     |
| [redis-client-url-and-encoding-tests](stories/redis-client-url-and-encoding-tests.md)                                           | client 8, url_param 12, encoding 1, unknown_commands 1                     | harness                                           | 350     |
| [redis-pipelining-commands-tests](stories/redis-pipelining-commands-tests.md)                                                   | pipelining_commands 32                                                     | harness                                           | 450     |
| [redis-transactions-tests](stories/redis-transactions-tests.md)                                                                 | transactions 30                                                            | harness                                           | 450     |
| [redis-scripting-tests](stories/redis-scripting-tests.md)                                                                       | scripting 21                                                               | harness                                           | 350     |
| [redis-scanning-tests](stories/redis-scanning-tests.md)                                                                         | scanning 25                                                                | harness                                           | 350     |
| [redis-publish-subscribe-and-keyspace-notifications-tests](stories/redis-publish-subscribe-and-keyspace-notifications-tests.md) | publish_subscribe 15, keyspace_notifications 10, manager 1                 | harness                                           | 450     |
| [redis-commands-on-geo-tests](stories/redis-commands-on-geo-tests.md)                                                           | commands_on_geo 38                                                         | harness                                           | 450     |
| [redis-sorting-blocking-value-types-tests](stories/redis-sorting-blocking-value-types-tests.md)                                 | sorting 11, blocking 10, value_types 11, sorted_sets 4                     | harness                                           | 450     |
| [redis-himport-tests](stories/redis-himport-tests.md)                                                                           | himport 13, distributed himport 11                                         | harness                                           | 350     |
| [redis-ruby-runtime-and-ssl-tests](stories/redis-ruby-runtime-and-ssl-tests.md)                                                 | fork 1, thread 1, ractor 3, ssl 5                                          | harness                                           | 250     |
| [redis-sentinel-tests](stories/redis-sentinel-tests.md)                                                                         | sentinel 18, sentinel_command 7                                            | harness                                           | 450     |
| [redis-distributed-sets-and-sorted-sets-tests](stories/redis-distributed-sets-and-sorted-sets-tests.md)                         | distributed sorted_sets 23, sets 12                                        | harness                                           | 450     |
| [redis-distributed-strings-lists-value-types-tests](stories/redis-distributed-strings-lists-value-types-tests.md)               | distributed strings 10, lists 9, value_types 11, hashes 1, hll 1           | harness                                           | 450     |
| [redis-distributed-clustering-sorting-blocking-tests](stories/redis-distributed-clustering-sorting-blocking-tests.md)           | distributed clustering 22, sorting 2, blocking 4                           | harness                                           | 400     |
| [redis-distributed-transactions-and-connection-tests](stories/redis-distributed-transactions-and-connection-tests.md)           | distributed transactions 17, distributed 4, connection 2                   | harness                                           | 350     |
| [redis-distributed-scripting-and-pubsub-tests](stories/redis-distributed-scripting-and-pubsub-tests.md)                         | distributed scripting 14, publish_subscribe 5                              | harness                                           | 300     |

### Landed

keyspace-notifications API and unit tests (trails#11604, #11617, #11622) and the
Bitmaps/Bless/Cluster/Geo/HyperLogLog/Arrays command modules (trails#11633): 13
stories, done.
