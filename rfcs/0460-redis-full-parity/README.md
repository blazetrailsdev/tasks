---
rfc: "0460-redis-full-parity"
title: "redis: finish redis-rb at 100% API and test parity"
status: active
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - "redis"
  - "parity"
clusters:
  - redis-tooling
  - redis-commands
  - redis-search
  - redis-lint-tests
  - redis-close
related-rfcs:
  - "0373-redis"
  - "0397-redis-parity-100"
  - "0408-redis-client-gem-port"
  - "0423-parity-one-stack"
priority: 3
---

# RFC 0460 — redis: finish redis-rb at 100% API and test parity

## Summary

`@blazetrails/redis` ports redis-rb 6.1.1. It stands at **70.4% of the API (1579/2244)** and
**82.1% of the tests (645/786)**. This RFC ports the rest: the JSON, search, stream, vector set and
remaining server commands, and their tests.

The test figure is too kind. redis-rb keeps most of its command tests in shared `Lint::*` modules,
and `parity:test` does not count those. Counted as Minitest runs them, redis is at
**41% of the tests (900/2,182)**. The first story makes the tool count them, so the published figure
will drop before it rises. 100% here means 2,182 of 2,182.

The work is 28 stories and about 15,500 estimated lines. Every story fits in one PR.

## Motivation

RFC 0397 was the previous attempt. It closed on 2026-12-25 with its own stories done, and left the large
command modules to stories in the redis backlog (RFC 0373). A backlog RFC never feeds the ready queue,
so nothing has picked them up:

- `Redis::Commands` includes 21 modules. Four are missing outright: `Json`, `Search`, `Streams` and
  `VectorSets`.
- An unported command does not fail loudly. `Commands#method_missing` sends it to the server and
  answers the raw reply, so `r.xrange("s")` works but returns something other than what the gem returns.
- The hash, list, set, sorted set and string commands are ported, but the gem's own tests for them are
  not: 335 tests in `lint/{hashes,lists,sets,sorted_sets,strings}.rb`. `parity:test` gives no sign of it.
- The backlog stories are out of date. Several name work that has since landed.

## Design

### What was measured

On trails `ab76a2ac95` (2026-12-27), in a fresh worktree:

```bash
pnpm parity:api --package redis --missing --arity --inheritance
pnpm parity:test --package redis --missing
```

|                                           |    Done |     Total |   Missing |
| ----------------------------------------- | ------: | --------: | --------: |
| API methods                               |    1579 |      2244 |       665 |
| Tests that `parity:test` counts           |     645 |       786 |       141 |
| `Lint::*` tests, once per including class |     255 |     1,396 |     1,141 |
| **All tests**                             | **900** | **2,182** | **1,282** |

The `Lint::*` row comes from reading `include Lint::X` in the vendored suite, less the tests an
including class overrides. `parity:test` will produce the official figure once the first story lands.

**API gap by subsystem.** A command counts once in its own module and again in each of `commands.rb`,
`redis.rb` and `pipeline.rb`, plus `distributed.rb` where it has a delegation. The 665 rows are therefore
far fewer methods than they look.

| Subsystem                                                                   | Rows |
| --------------------------------------------------------------------------- | ---: |
| Search (`modules/search/*`)                                                 |  348 |
| JSON                                                                        |  114 |
| Streams                                                                     |   84 |
| Vector sets                                                                 |   65 |
| Server (`bgsave`, `waitaof`, `hotkeys_*`, `slowlog`, `sync`, `monitor`)     |   39 |
| `zmove`, `zmovemember`                                                      |   10 |
| `SubscribedClient` read slices, `Connection.drivers`, `Distributed#hstrlen` |    5 |

### CI needs no new server

RFC 0397 left open whether the module tests would need another Redis image. They do not. The
`redis:8.12` image that `packages/redis/docker-compose.yml` already starts loads the JSON, search and
vector set modules.

To confirm it, the gem's own Ruby tests for everything this RFC ports were run against that image on
2026-12-27. All 21 files passed. One test skipped: `test_hybrid_with_cursor`, which the gem itself skips
on Redis 8.11 and later. So a ported test that fails is a bug in the port, and a skip is not an answer.

### Shape of a story

- **Source and tests land together.** Where a module's tests are too many for one PR, the first story
  ports the source with the first part of the tests, and later stories port the rest.
- **Exact names.** Each story lists its tests by Ruby name.
- **Ruby's structure.** A module goes in the file and position the gem gives it, following
  `packages/redis/lib/commands/geo.ts`: an object of `this: CommandHost` functions, included in
  `commands.ts`, with the reply lambdas in `commands.ts` and the `Distributed` delegations in Ruby order.

### Stories taken from the redis backlog

Seven stories move here from RFC 0373, rewritten against today's code: `redis-commands-json-module`,
`redis-commands-search-module`, `redis-commands-streams-module`, `redis-commands-vector-sets-module`,
`redis-server-and-function-commands`, `redis-multi-element-move-commands` and
`redis-hash-member-order-and-redundant-casts`.

Four stay behind and should be closed when this merges:

| Story                                     | Why                                                                                                         |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `redis-commands-arrays-module`            | Landed in trails#11633, #11638 and #11643.                                                                  |
| `redis-commands-small-modules`            | Landed in the same PRs. Its leftover `HashifyCluster*` lambdas are in `redis-server-and-function-commands`. |
| `redis-commands-unported-modules`         | An umbrella over the module stories. This RFC replaces it.                                                  |
| `redis-hash-set-and-sorted-set-gem-tests` | Replaced by four `redis-lint-*` stories here; its 900 estimate covered about 2,500 lines of Ruby.           |

## Non-goals

- **redis-clustering:** a separate gem in the same repository (`vendor/redis/v6.1.1/cluster`). The redis
  package mirrors only `lib/`.
- **Parameter names:** 472 of 500 pairs match. The redis exemption is owned by `param-names-enroll-all`,
  which covers every package.
- **The three arity rows** (`_client` twice, `Future#_set`): the comparer pairs them with the wrong Ruby
  method. `converge-arity-mismatches-the-gate-seeded` (RFC 0423) owns the fix.
- **`gem-packages-lint-drift-redundant-casts`** stays in RFC 0373. It covers 17 packages.

## Alternatives considered

- **Stop at `parity:test`'s current 786.** This drops about half the stories and gives a green 100% with no
  test of `hset`, `zadd` or `xread`. Rejected: the number would be wrong.
- **Enroll the `Lint` modules last.** The figure would never dip. Rejected: until they are enrolled, no
  story that ports a `Lint` module can show its tests counted, and nothing stops them regressing.
- **Work the stories from the backlog.** Rejected: they have no order, several are stale, and the search
  story alone is about 3,600 lines of Ruby.
- **Keep every module's source and tests in one PR.** Rejected: streams and search would each be well over
  the 1,000-line ceiling.

## Rollout

1. **Foundations.** The first records a baseline that holds the counts. The second edits the lines of
   `distributed.ts` that five later stories add to.
   - `redis-lint-modules-count-in-parity-test`
   - `redis-hash-member-order-and-redundant-casts`
2. **Commands, and tests for existing commands, in parallel.** An indented story follows the one above it.
   The JSON, vector set and stream module stories all edit the include list in `commands.ts`, so expect small
   conflicts there.
   - `redis-subscribed-client-read-slices-and-connection-drivers` (no deps, so it can start at any time)
   - `redis-server-and-function-commands`
   - `redis-commands-json-module`
     - `redis-lint-json-array-object-and-string-tests`
   - `redis-commands-vector-sets-module`
   - `redis-commands-streams-module`
     - `redis-lint-streams-range-and-read-tests`
     - `redis-lint-streams-consumer-group-tests`
   - `redis-multi-element-move-commands`
     - `redis-lint-sorted-sets-tests`, then `redis-lint-sorted-sets-range-and-store-tests`
   - `redis-lint-hashes-tests`
   - `redis-lint-lists-tests`
   - `redis-lint-sets-tests`
   - `redis-lint-strings-set-and-get-tests`
     - `redis-lint-strings-counter-bit-and-multi-key-tests`
3. **Search.** The first five need no server, and those without deps can start alongside phase 2.
   - `redis-search-schema-fields-and-index-definition`
     - `redis-search-query`
     - `redis-search-aggregation`
   - `redis-search-result-parser`
   - `redis-search-hybrid-query`
   - `redis-commands-search-module`, which joins them to the client and also waits on
     `redis-commands-json-module`
     - `redis-lint-search-index-and-query-tests`, then
       `redis-lint-search-aggregate-dictionary-and-field-tests` and
       `redis-lint-search-hybrid-and-vector-tests`
4. **Close-out.** Turns on the 100% gate.
   - `redis-full-parity-close-out`

## Verification

- `pnpm parity:api --package redis` reports 2244/2244 methods and 44/44 files.
- `pnpm parity:test --package redis` reports 0 missing of 2,182. Five are permanent skips today (`fork`,
  Ractors and frozen Strings), and this RFC adds none.
- `packages/redis/parity/parity-ratchet.json` is `{ "complete": true }`, so CI holds both at 100%.

## Open questions

None block the RFC.

1. **`SubscribedClient`'s read slices.** They exist because Ruby threads can write to a connection that is
   mid-read. Node has no threads, but it does have a `close` or `unsubscribe` that arrives during a pending
   read. Recommendation: port them, as the story says, and receipt a member `PERMANENT` only if it proves
   meaningless.

## Stories

"API" and "Tests" are the missing rows each story removes. They add up to the 665 and 1,282 above.

| Story                                                                                                                               |     API |     Tests | Deps                                                                                                                            |    Est LOC |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------: | --------: | ------------------------------------------------------------------------------------------------------------------------------- | ---------: |
| [redis-lint-modules-count-in-parity-test](stories/redis-lint-modules-count-in-parity-test.md)                                       |       — |         — | —                                                                                                                               |        300 |
| [redis-hash-member-order-and-redundant-casts](stories/redis-hash-member-order-and-redundant-casts.md)                               |       — |         — | —                                                                                                                               |        300 |
| [redis-subscribed-client-read-slices-and-connection-drivers](stories/redis-subscribed-client-read-slices-and-connection-drivers.md) |       4 |         — | —                                                                                                                               |        220 |
| [redis-server-and-function-commands](stories/redis-server-and-function-commands.md)                                                 |      39 |        48 | redis-hash-member-order-and-redundant-casts                                                                                     |        820 |
| [redis-multi-element-move-commands](stories/redis-multi-element-move-commands.md)                                                   |      10 |         — | redis-hash-member-order-and-redundant-casts                                                                                     |        120 |
| [redis-commands-json-module](stories/redis-commands-json-module.md)                                                                 |     114 |        90 | redis-hash-member-order-and-redundant-casts, redis-lint-modules-count-in-parity-test                                            |        800 |
| [redis-lint-json-array-object-and-string-tests](stories/redis-lint-json-array-object-and-string-tests.md)                           |       — |        82 | redis-commands-json-module                                                                                                      |        290 |
| [redis-commands-vector-sets-module](stories/redis-commands-vector-sets-module.md)                                                   |      65 |       107 | redis-hash-member-order-and-redundant-casts, redis-lint-modules-count-in-parity-test                                            |        900 |
| [redis-commands-streams-module](stories/redis-commands-streams-module.md)                                                           |      84 |        40 | redis-lint-modules-count-in-parity-test                                                                                         |        900 |
| [redis-lint-streams-range-and-read-tests](stories/redis-lint-streams-range-and-read-tests.md)                                       |       — |        47 | redis-commands-streams-module                                                                                                   |        460 |
| [redis-lint-streams-consumer-group-tests](stories/redis-lint-streams-consumer-group-tests.md)                                       |       — |        62 | redis-commands-streams-module                                                                                                   |        830 |
| [redis-search-schema-fields-and-index-definition](stories/redis-search-schema-fields-and-index-definition.md)                       |      38 |        17 | —                                                                                                                               |        530 |
| [redis-search-query](stories/redis-search-query.md)                                                                                 |      87 |        10 | redis-search-schema-fields-and-index-definition                                                                                 |        680 |
| [redis-search-aggregation](stories/redis-search-aggregation.md)                                                                     |      35 |         9 | redis-search-schema-fields-and-index-definition                                                                                 |        420 |
| [redis-search-result-parser](stories/redis-search-result-parser.md)                                                                 |      35 |        25 | —                                                                                                                               |        640 |
| [redis-search-hybrid-query](stories/redis-search-hybrid-query.md)                                                                   |      17 |         2 | —                                                                                                                               |        320 |
| [redis-commands-search-module](stories/redis-commands-search-module.md)                                                             |     136 |        17 | redis-commands-json-module, redis-search-query, redis-search-aggregation, redis-search-result-parser, redis-search-hybrid-query |        900 |
| [redis-lint-search-index-and-query-tests](stories/redis-lint-search-index-and-query-tests.md)                                       |       — |        32 | redis-commands-search-module, redis-lint-modules-count-in-parity-test                                                           |        620 |
| [redis-lint-search-aggregate-dictionary-and-field-tests](stories/redis-lint-search-aggregate-dictionary-and-field-tests.md)         |       — |        40 | redis-lint-search-index-and-query-tests                                                                                         |        690 |
| [redis-lint-search-hybrid-and-vector-tests](stories/redis-lint-search-hybrid-and-vector-tests.md)                                   |       — |        31 | redis-lint-search-index-and-query-tests                                                                                         |        670 |
| [redis-lint-hashes-tests](stories/redis-lint-hashes-tests.md)                                                                       |       1 |       139 | redis-lint-modules-count-in-parity-test, redis-hash-member-order-and-redundant-casts                                            |        820 |
| [redis-lint-lists-tests](stories/redis-lint-lists-tests.md)                                                                         |       — |        47 | redis-lint-modules-count-in-parity-test                                                                                         |        360 |
| [redis-lint-sets-tests](stories/redis-lint-sets-tests.md)                                                                           |       — |       136 | redis-lint-modules-count-in-parity-test                                                                                         |        800 |
| [redis-lint-sorted-sets-tests](stories/redis-lint-sorted-sets-tests.md)                                                             |       — |        71 | redis-lint-modules-count-in-parity-test, redis-multi-element-move-commands                                                      |        660 |
| [redis-lint-sorted-sets-range-and-store-tests](stories/redis-lint-sorted-sets-range-and-store-tests.md)                             |       — |        43 | redis-lint-sorted-sets-tests                                                                                                    |        420 |
| [redis-lint-strings-set-and-get-tests](stories/redis-lint-strings-set-and-get-tests.md)                                             |       — |        98 | redis-lint-modules-count-in-parity-test                                                                                         |        480 |
| [redis-lint-strings-counter-bit-and-multi-key-tests](stories/redis-lint-strings-counter-bit-and-multi-key-tests.md)                 |       — |        89 | redis-lint-strings-set-and-get-tests                                                                                            |        480 |
| [redis-full-parity-close-out](stories/redis-full-parity-close-out.md)                                                               |       — |         — | every chain end                                                                                                                 |         60 |
| **Total (28 stories)**                                                                                                              | **665** | **1,282** |                                                                                                                                 | **15,490** |

## Changelog

- 2026-12-27: initial RFC
