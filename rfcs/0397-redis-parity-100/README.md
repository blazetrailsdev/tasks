---
rfc: "0397-redis-parity-100"
title: "redis: parity back to 100%"
status: active
created: 2026-12-19
updated: 2026-12-19
owner: "@deanmarano"
packages:
  - "redis"
clusters:
  - redis-api
  - redis-tests
priority: 2
---

# RFC 0397 — redis: parity back to 100%

## Summary

Split out of 0396-package-parity-true-up on 2026-12-19. redis was the largest
gap in that RFC: 58 stories, 1075 items and about
17,728 est-LOC. This RFC owns those stories unchanged. When they and the
owned-elsewhere stories below land, redis reads 100% on `parity:api` and
`parity:test`.

## Motivation

On 2026-12-18 trailmap showed redis at 1,038 missing API members and
778 missing tests. A gap that size swamped the per-package true-up
RFC; a redis-only RFC can be scheduled, prioritised and closed on its own.

## Design

The gap was measured and the stories cut exactly as described in
0396-package-parity-true-up (trails `origin/main` `3d2c9df2a7`;
`parity:test --missing --cached`, `parity:api --missing --arity --inheritance`
on a clean build; at most 30 tests or 20 API members per story; every story
lists its exact items). Items that cannot run on Node get a `PERMANENT-SKIP`
with a `docs/porting/runtime-facts.md` reason, which counts as done.

### Gap already owned by open stories elsewhere

| Package | Ruby file                                            | Gap | Already owned by                                                                          |
| ------- | ---------------------------------------------------- | --- | ----------------------------------------------------------------------------------------- |
| redis   | `commands.rb`                                        | 149 | redis-commands-unported-modules, redis-commands-arrays-module, redis-commands-json-module |
| redis   | `commands/arrays.rb`                                 | 19  | redis-commands-arrays-module                                                              |
| redis   | `commands/lists.rb`                                  | 3   | redis-multi-element-move-commands                                                         |
| redis   | `commands/modules/json.rb`                           | 23  | redis-commands-json-module                                                                |
| redis   | `commands/modules/search/aggregation.rb`             | 35  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/field.rb`                   | 18  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/hybrid.rb`                  | 17  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/index.rb`                   | 20  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/index_definition.rb`        | 10  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/miscellaneous.rb`           | 29  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/query.rb`                   | 82  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/result.rb`                  | 35  | redis-commands-search-module                                                              |
| redis   | `commands/modules/search/schema.rb`                  | 15  | redis-commands-search-module                                                              |
| redis   | `commands/scripting.rb`                              | 1   | redis-server-and-function-commands                                                        |
| redis   | `commands/server.rb`                                 | 12  | redis-server-and-function-commands                                                        |
| redis   | `commands/sorted_sets.rb`                            | 3   | redis-multi-element-move-commands, redis-scan-each-answers-an-enumerator                  |
| redis   | `commands/streams.rb`                                | 21  | redis-commands-streams-module                                                             |
| redis   | `commands/vector_sets.rb`                            | 13  | redis-commands-vector-sets-module                                                         |
| redis   | `distributed.rb`                                     | 88  | redis-commands-unported-modules, redis-commands-arrays-module, redis-commands-json-module |
| redis   | `distributed/commands_on_json_test.rb`               | 1   | redis-commands-json-module                                                                |
| redis   | `distributed/remote_server_control_commands_test.rb` | 8   | redis-server-and-function-commands                                                        |
| redis   | `modules/commands_on_json_test.rb`                   | 9   | redis-commands-json-module                                                                |
| redis   | `modules/search_offline_test.rb`                     | 80  | redis-commands-search-module                                                              |
| redis   | `redis/bitpos_test.rb`                               | 8   | redis-commands-small-modules                                                              |
| redis   | `redis/commands_on_streams_test.rb`                  | 2   | redis-commands-streams-module                                                             |
| redis   | `redis/commands_on_vector_sets_test.rb`              | 1   | redis-commands-vector-sets-module                                                         |
| redis   | `redis/persistence_control_commands_test.rb`         | 3   | redis-server-and-function-commands                                                        |
| redis   | `redis/remote_server_control_commands_test.rb`       | 34  | redis-server-and-function-commands                                                        |
| redis   | `subscribe.rb`                                       | 3   | port-redis-client-and-rebase-redis-on-it                                                  |

## Non-goals

- Changing the scope or bodies of the moved stories.
- Any package other than redis.

## Alternatives considered

- Keep redis in 0396: rejected, it dominated that RFC's story count and kept the
  small-gap packages from reading as a closable unit.

## Rollout

Run API stories before test stories in the same file, since most of those
tests exercise the missing members. No hard `deps` are set; items are scoped
to disjoint files.

## Verification

- Each story's AC: its items no longer appear in `--missing`, or carry a
  `PERMANENT-SKIP` reason.
- RFC done: trailmap shows redis at 100% api and 100% tests.

## Open questions

None.

## Stories

| Story                                                                                                                                                       | Package | Items | Est LOC |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----- | ------- |
| [redis-port-missing-tests-distributed-blocking-commands-test-and-more](stories/redis-port-missing-tests-distributed-blocking-commands-test-and-more.md)     | redis   | 30    | 420     |
| [redis-port-distributed-commands-on-sets-test-tests](stories/redis-port-distributed-commands-on-sets-test-tests.md)                                         | redis   | 12    | 168     |
| [redis-port-distributed-commands-on-sorted-sets-test-tests](stories/redis-port-distributed-commands-on-sorted-sets-test-tests.md)                           | redis   | 23    | 322     |
| [redis-port-missing-tests-distributed-commands-on-strings-test-and-more](stories/redis-port-missing-tests-distributed-commands-on-strings-test-and-more.md) | redis   | 21    | 294     |
| [redis-port-missing-tests-distributed-commands-requiring-clustering-tes](stories/redis-port-missing-tests-distributed-commands-requiring-clustering-tes.md) | redis   | 28    | 392     |
| [redis-port-missing-tests-distributed-himport-test-and-more](stories/redis-port-missing-tests-distributed-himport-test-and-more.md)                         | redis   | 19    | 266     |
| [redis-port-missing-tests-distributed-scripting-test-and-more](stories/redis-port-missing-tests-distributed-scripting-test-and-more.md)                     | redis   | 16    | 224     |
| [redis-port-missing-tests-distributed-transactions-test-and-more](stories/redis-port-missing-tests-distributed-transactions-test-and-more.md)               | redis   | 27    | 378     |
| [redis-port-missing-tests-redis-client-test-and-more](stories/redis-port-missing-tests-redis-client-test-and-more.md)                                       | redis   | 18    | 252     |
| [redis-port-redis-commands-on-geo-test-tests-1](stories/redis-port-redis-commands-on-geo-test-tests-1.md)                                                   | redis   | 19    | 266     |
| [redis-port-redis-commands-on-geo-test-tests-2](stories/redis-port-redis-commands-on-geo-test-tests-2.md)                                                   | redis   | 19    | 266     |
| [redis-port-missing-tests-redis-commands-on-sorted-sets-test-and-more](stories/redis-port-missing-tests-redis-commands-on-sorted-sets-test-and-more.md)     | redis   | 29    | 406     |
| [redis-port-missing-tests-redis-connection-test-and-more](stories/redis-port-missing-tests-redis-connection-test-and-more.md)                               | redis   | 22    | 308     |
| [redis-port-redis-himport-test-tests](stories/redis-port-redis-himport-test-tests.md)                                                                       | redis   | 13    | 182     |
| [redis-port-redis-internals-test-tests-1](stories/redis-port-redis-internals-test-tests-1.md)                                                               | redis   | 21    | 294     |
| [redis-port-redis-internals-test-tests-2](stories/redis-port-redis-internals-test-tests-2.md)                                                               | redis   | 21    | 294     |
| [redis-port-redis-keyspace-notifications-channels-test-tests](stories/redis-port-redis-keyspace-notifications-channels-test-tests.md)                       | redis   | 13    | 182     |
| [redis-port-redis-keyspace-notifications-manager-test-tests-1](stories/redis-port-redis-keyspace-notifications-manager-test-tests-1.md)                     | redis   | 23    | 322     |
| [redis-port-redis-keyspace-notifications-manager-test-tests-2](stories/redis-port-redis-keyspace-notifications-manager-test-tests-2.md)                     | redis   | 23    | 322     |
| [redis-port-redis-keyspace-notifications-notification-test-tests](stories/redis-port-redis-keyspace-notifications-notification-test-tests.md)               | redis   | 8     | 112     |
| [redis-port-redis-keyspace-notifications-parser-test-tests](stories/redis-port-redis-keyspace-notifications-parser-test-tests.md)                           | redis   | 29    | 406     |
| [redis-port-redis-keyspace-notifications-test-tests](stories/redis-port-redis-keyspace-notifications-test-tests.md)                                         | redis   | 10    | 140     |
| [redis-port-redis-pipelining-commands-test-tests-1](stories/redis-port-redis-pipelining-commands-test-tests-1.md)                                           | redis   | 16    | 224     |
| [redis-port-redis-pipelining-commands-test-tests-2](stories/redis-port-redis-pipelining-commands-test-tests-2.md)                                           | redis   | 16    | 224     |
| [redis-port-missing-tests-redis-publish-subscribe-test-and-more](stories/redis-port-missing-tests-redis-publish-subscribe-test-and-more.md)                 | redis   | 18    | 252     |
| [redis-port-redis-scanning-test-tests](stories/redis-port-redis-scanning-test-tests.md)                                                                     | redis   | 25    | 350     |
| [redis-port-redis-scripting-test-tests](stories/redis-port-redis-scripting-test-tests.md)                                                                   | redis   | 21    | 294     |
| [redis-port-missing-tests-redis-sorting-test-and-more](stories/redis-port-missing-tests-redis-sorting-test-and-more.md)                                     | redis   | 17    | 238     |
| [redis-port-redis-transactions-test-tests](stories/redis-port-redis-transactions-test-tests.md)                                                             | redis   | 30    | 420     |
| [redis-port-missing-tests-redis-unknown-commands-test-and-more](stories/redis-port-missing-tests-redis-unknown-commands-test-and-more.md)                   | redis   | 27    | 378     |
| [redis-port-sentinel-sentinel-test-tests](stories/redis-port-sentinel-sentinel-test-tests.md)                                                               | redis   | 18    | 252     |
| [redis-api-missing-commands-bitmaps-and-more](stories/redis-api-missing-commands-bitmaps-and-more.md)                                                       | redis   | 13    | 260     |
| [redis-api-missing-commands-geo-and-more](stories/redis-api-missing-commands-geo-and-more.md)                                                               | redis   | 16    | 320     |
| [redis-api-keyspace-notifications-channels](stories/redis-api-keyspace-notifications-channels.md)                                                           | redis   | 9     | 180     |
| [redis-api-keyspace-notifications-manager](stories/redis-api-keyspace-notifications-manager.md)                                                             | redis   | 16    | 320     |
| [redis-api-keyspace-notifications-manager-2](stories/redis-api-keyspace-notifications-manager-2.md)                                                         | redis   | 16    | 320     |
| [redis-api-keyspace-notifications-manager-3](stories/redis-api-keyspace-notifications-manager-3.md)                                                         | redis   | 16    | 320     |
| [redis-api-keyspace-notifications-notification](stories/redis-api-keyspace-notifications-notification.md)                                                   | redis   | 15    | 300     |
| [redis-api-missing-keyspace-notifications-parser-and-more](stories/redis-api-missing-keyspace-notifications-parser-and-more.md)                             | redis   | 16    | 320     |
| [redis-api-pipeline](stories/redis-api-pipeline.md)                                                                                                         | redis   | 19    | 380     |
| [redis-api-pipeline-2](stories/redis-api-pipeline-2.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-3](stories/redis-api-pipeline-3.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-4](stories/redis-api-pipeline-4.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-5](stories/redis-api-pipeline-5.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-6](stories/redis-api-pipeline-6.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-7](stories/redis-api-pipeline-7.md)                                                                                                     | redis   | 19    | 380     |
| [redis-api-pipeline-8](stories/redis-api-pipeline-8.md)                                                                                                     | redis   | 17    | 340     |
| [redis-api-redis](stories/redis-api-redis.md)                                                                                                               | redis   | 19    | 380     |
| [redis-api-redis-2](stories/redis-api-redis-2.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-3](stories/redis-api-redis-3.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-4](stories/redis-api-redis-4.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-5](stories/redis-api-redis-5.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-6](stories/redis-api-redis-6.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-7](stories/redis-api-redis-7.md)                                                                                                           | redis   | 19    | 380     |
| [redis-api-redis-8](stories/redis-api-redis-8.md)                                                                                                           | redis   | 17    | 340     |
| [redis-api-xxh3](stories/redis-api-xxh3.md)                                                                                                                 | redis   | 13    | 260     |
| [redis-api-xxh3-2](stories/redis-api-xxh3-2.md)                                                                                                             | redis   | 12    | 240     |
| [redis-api-inheritance-mismatches](stories/redis-api-inheritance-mismatches.md)                                                                             | redis   | 1     | 40      |
