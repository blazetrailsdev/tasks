---
rfc: "0398-dalli-parity-100"
title: "dalli: parity back to 100%"
status: active
created: 2026-12-19
updated: 2026-12-21
owner: "@deanmarano"
packages:
  - "dalli"
  - "parity"
clusters:
  - dalli-api
  - dalli-tests
priority: 2
---

# RFC 0398 — dalli: parity back to 100%

## Summary

`@blazetrails/dalli` stays a wrapper over npm `memjs`. This RFC brings it to
100% on `parity:api` and `parity:test` by excluding dalli's wire layer from
parity, adding the missing client methods over memjs, and porting the remaining
upstream tests. It was rewritten on 2026-12-21. The first version was cut from
the full upstream gap, as though the wire layer would be ported, so its
unfinished stories were closed and replaced.

## Motivation

On trails `f6b0aa36fe`, dalli is at 281/559 API members and 218/1157 tests, with
39 tests skipped. Much of the gap is dalli's meta-protocol wire layer: its
sockets, request formatter, response processor and pipelining classes. The
operator ruled on 2026-12-10, and again on 2026-12-21, that this layer is not
ported. While parity counts it, dalli cannot reach 100%.

## Design

### The wire layer is out of scope

`dalli-exclude-wire-layer-from-parity` registers these in
`packages/parity/lib/unported-files` and writes the
`docs/porting/out-of-scope.md` section the other stories cite:

- Sources: `socket.rb`, `protocol/meta.rb`, `protocol/connection_manager.rb`,
  `protocol/request_formatter.rb`, `protocol/response_processor.rb`,
  `protocol/response_buffer.rb` and `pipelined_{getter,setter,deleter}.rb`
  (214 missing members).
- Tests: the ten unit-test files for those sources (355 missing tests).
- 24 pipeline-only members of `protocol/base.rb` and `client.rb`, through
  `scopedSkipGroups`.

TS already written for this layer stays in place. `protocol/connection-manager.ts`
is live code: it runs `memjs.Server` sockets.

### Client methods over memjs

memjs supplies the socket. `protocol/base.ts` builds binary-protocol frames
itself, so any operation the binary protocol has is available.

| Method                                         | Approach                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| `append`, `prepend`, `gat`                     | Their own binary opcodes                                                 |
| `set_multi`, `delete_multi`                    | Keys grouped by server, quiet frames ended by a `NOOP`                   |
| `get_multi_cas`                                | Same, reading each reply's cas                                           |
| `quiet` / `multi`                              | Quiet opcodes; error replies discarded at the end of the block, as dalli |
| `with_deadline`                                | Already on the client; operations start to honour it                     |
| `get_with_metadata`, `get_multi_with_metadata` | Value and cas; meta-only fields are nil                                  |
| `fetch_with_lock`                              | Lock key taken with `add`                                                |
| Routing tokens                                 | Validated and accepted, not sent: the binary protocol has no such field  |
| Tombstones (`invalidate: true`)                | Options validated, then `NotImplementedError`                            |

A test whose assertion only the meta wire can satisfy becomes a
`PERMANENT-SKIP` citing the out-of-scope section.

### Accounting

- API: 64 members are missing outside the excluded files. 24 are scoped skips,
  39 are listed in stories, and one is `dalli-client-get-multi-yielding`.
- Tests: 901 missing, less 355 excluded, leaves 546, all listed by name in the
  stories. Of the 39 skipped, 37 are assigned to a story, one waits on
  `thread-aref-is-fiber-local` (RFC 0348), and one is already permanent.

## Non-goals

- Porting dalli's meta protocol or sockets, or dropping memjs.
  `port-dalli-protocol-layer-and-drop-memjs` (RFC 0371) is closed as won't-do.
- Unix-socket servers, which memjs does not support.

## Alternatives considered

- Port the wire layer and drop memjs: rejected by the operator, who prefers a
  wrapper to re-implementing a memcached client. The cost is the meta-only
  behaviour above: item metadata, tombstones and routing tokens.
- A `PERMANENT-SKIP` for every wire-layer item: hundreds of receipts giving one
  reason.

## Rollout

`dalli-exclude-wire-layer-from-parity` goes first; every other parity story
depends on it. The unit-test stories can then run in parallel. Among the client
stories, `set_multi` comes before metadata, metadata before `fetch_with_lock`,
and routing tokens last. The dependencies are set on the stories.

## Verification

- Each story: its items leave `--missing`, and each skip it leaves is
  `PERMANENT-SKIP` or names an open story.
- RFC done: `parity:api` and `parity:test` read 100% for dalli.

## Open questions

1. Routing tokens were first scoped here as client-side ring routing. They are
   meta flags for a proxy. The story's default is to accept them and not send
   them; the alternative is to raise.
2. `invalidate: true` raises `NotImplementedError` by default, so that it never
   silently becomes a plain delete.

## Stories

Stories closed or finished before the rewrite are not listed.

| Story                                                                                                                                       | Tests | API | Est LOC |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ----- | --- | ------- |
| [dalli-exclude-wire-layer-from-parity](stories/dalli-exclude-wire-layer-from-parity.md)                                                     | 0     | 0   | 260     |
| [dalli-port-key-manager-tests](stories/dalli-port-key-manager-tests.md)                                                                     | 42    | 0   | 480     |
| [dalli-port-value-serializer-tests](stories/dalli-port-value-serializer-tests.md)                                                           | 32    | 0   | 420     |
| [dalli-port-value-marshaller-and-protocol-base-tests](stories/dalli-port-value-marshaller-and-protocol-base-tests.md)                       | 36    | 0   | 470     |
| [dalli-port-value-compressor-tests](stories/dalli-port-value-compressor-tests.md)                                                           | 38    | 0   | 480     |
| [dalli-port-key-regularizer-ring-deadline-instrumentation-tests](stories/dalli-port-key-regularizer-ring-deadline-instrumentation-tests.md) | 26    | 0   | 360     |
| [dalli-port-client-options-and-strict-warnings-tests](stories/dalli-port-client-options-and-strict-warnings-tests.md)                       | 27    | 0   | 380     |
| [dalli-port-rack-session-tests](stories/dalli-port-rack-session-tests.md)                                                                   | 28    | 0   | 420     |
| [dalli-client-append-prepend-gat-over-memjs](stories/dalli-client-append-prepend-gat-over-memjs.md)                                         | 27    | 5   | 450     |
| [dalli-port-encoding-marshal-namespace-integration-tests](stories/dalli-port-encoding-marshal-namespace-integration-tests.md)               | 13    | 0   | 200     |
| [dalli-client-with-deadline-and-ttl-integration-tests](stories/dalli-client-with-deadline-and-ttl-integration-tests.md)                     | 32    | 1   | 480     |
| [dalli-client-set-multi-delete-multi-get-multi-cas](stories/dalli-client-set-multi-delete-multi-get-multi-cas.md)                           | 26    | 5   | 480     |
| [dalli-port-pipelined-get-integration-tests](stories/dalli-port-pipelined-get-integration-tests.md)                                         | 23    | 0   | 380     |
| [dalli-port-large-multi-get-and-lost-server-integration-tests](stories/dalli-port-large-multi-get-and-lost-server-integration-tests.md)     | 27    | 0   | 400     |
| [dalli-client-quiet-multi-over-memjs](stories/dalli-client-quiet-multi-over-memjs.md)                                                       | 25    | 12  | 420     |
| [dalli-client-get-with-metadata-partial](stories/dalli-client-get-with-metadata-partial.md)                                                 | 27    | 5   | 420     |
| [dalli-client-fetch-with-lock-add-emulation](stories/dalli-client-fetch-with-lock-add-emulation.md)                                         | 18    | 2   | 480     |
| [dalli-port-thundering-herd-integration-tests-2](stories/dalli-port-thundering-herd-integration-tests-2.md)                                 | 17    | 0   | 300     |
| [dalli-network-errors-map-to-retryable](stories/dalli-network-errors-map-to-retryable.md)                                                   | 25    | 4   | 480     |
| [dalli-port-network-integration-tests-2](stories/dalli-port-network-integration-tests-2.md)                                                 | 24    | 0   | 400     |
| [dalli-port-failover-auth-admin-integration-tests](stories/dalli-port-failover-auth-admin-integration-tests.md)                             | 18    | 0   | 280     |
| [dalli-routing-tokens-in-ring](stories/dalli-routing-tokens-in-ring.md)                                                                     | 31    | 4   | 480     |
| [dalli-tombstone-tests-permanent-skip](stories/dalli-tombstone-tests-permanent-skip.md)                                                     | 21    | 1   | 300     |
| [dalli-client-get-multi-yielding](stories/dalli-client-get-multi-yielding.md)                                                               | 0     | 1   | 150     |
| [dalli-instrumentation-wrap-opentelemetry-api](stories/dalli-instrumentation-wrap-opentelemetry-api.md)                                     | 0     | 0   | —       |
