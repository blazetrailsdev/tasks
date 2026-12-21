---
rfc: "0398-dalli-parity-100"
title: "dalli: parity back to 100%"
status: active
created: 2026-12-19
updated: 2026-12-19
owner: "@deanmarano"
packages:
  - "dalli"
  - "parity"
clusters:
  - dalli-api
  - dalli-tests
priority: 3
---

# RFC 0398 — dalli: parity back to 100%

## Summary

Split out of 0396-package-parity-true-up on 2026-12-19. dalli was the largest
gap in that RFC: 62 stories, 1189 items and about
17,788 est-LOC. This RFC owns those stories unchanged. When they and the
owned-elsewhere stories below land, dalli reads 100% on `parity:api` and
`parity:test`.

## Motivation

On 2026-12-18 trailmap showed dalli at 340 missing API members and
1,060 missing tests. A gap that size swamped the per-package true-up
RFC; a dalli-only RFC can be scheduled, prioritised and closed on its own.

## Design

The gap was measured and the stories cut exactly as described in
0396-package-parity-true-up (trails `origin/main` `3d2c9df2a7`;
`parity:test --missing --cached`, `parity:api --missing --arity --inheritance`
on a clean build; at most 30 tests or 20 API members per story; every story
lists its exact items). Items that cannot run on Node get a `PERMANENT-SKIP`
with a `docs/porting/runtime-facts.md` reason, which counts as done.

### Gap already owned by open stories elsewhere

| Package | Ruby file                                 | Gap | Already owned by                                                                                     |
| ------- | ----------------------------------------- | --- | ---------------------------------------------------------------------------------------------------- |
| dalli   | `client.rb`                               | 29  | dalli-routing-token-and-tombstone-upstream-tests-remainder, port-dalli-protocol-layer-and-drop-memjs |
| dalli   | `integration/test_routing_tokens.rb`      | 12  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                           |
| dalli   | `integration/test_routing_tokens_bulk.rb` | 19  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                           |
| dalli   | `integration/test_tombstone.rb`           | 21  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                           |
| dalli   | `protocol/base.rb`                        | 37  | dalli-routing-token-and-tombstone-upstream-tests-remainder, port-dalli-protocol-layer-and-drop-memjs |
| dalli   | `protocol/meta.rb`                        | 42  | port-dalli-protocol-layer-and-drop-memjs                                                             |
| dalli   | `protocol/request_formatter.rb`           | 23  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                           |
| dalli   | `ring.rb`                                 | 4   | port-dalli-protocol-layer-and-drop-memjs                                                             |
| dalli   | `socket.rb`                               | 25  | port-dalli-protocol-layer-and-drop-memjs                                                             |

## Non-goals

- Changing the scope or bodies of the moved stories.
- Any package other than dalli.

## Alternatives considered

- Keep dalli in 0396: rejected, it dominated that RFC's story count and kept the
  small-gap packages from reading as a closable unit.

## Rollout

Run API stories before test stories in the same file, since most of those
tests exercise the missing members. No hard `deps` are set; items are scoped
to disjoint files.

## Verification

- Each story's AC: its items no longer appear in `--missing`, or carry a
  `PERMANENT-SKIP` reason.
- RFC done: trailmap shows dalli at 100% api and 100% tests.

## Open questions

None.

## Stories

| Story                                                                                                                                                       | Package | Items | Est LOC |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----- | ------- |
| [dalli-port-missing-tests-integration-test-operations-and-more](stories/dalli-port-missing-tests-integration-test-operations-and-more.md)                   | dalli   | 30    | 420     |
| [dalli-port-missing-tests-integration-test-auto-created-keys-and-more](stories/dalli-port-missing-tests-integration-test-auto-created-keys-and-more.md)     | dalli   | 11    | 154     |
| [dalli-port-missing-tests-integration-test-cas-and-more](stories/dalli-port-missing-tests-integration-test-cas-and-more.md)                                 | dalli   | 27    | 378     |
| [dalli-port-missing-tests-integration-test-defer-drain-and-more](stories/dalli-port-missing-tests-integration-test-defer-drain-and-more.md)                 | dalli   | 30    | 420     |
| [dalli-port-missing-tests-integration-test-fiber-concurrency-and-more](stories/dalli-port-missing-tests-integration-test-fiber-concurrency-and-more.md)     | dalli   | 20    | 280     |
| [dalli-port-missing-tests-integration-test-large-multi-get-and-more](stories/dalli-port-missing-tests-integration-test-large-multi-get-and-more.md)         | dalli   | 29    | 406     |
| [dalli-port-missing-tests-integration-test-multi-key-lost-server-and-mo](stories/dalli-port-missing-tests-integration-test-multi-key-lost-server-and-mo.md) | dalli   | 27    | 378     |
| [dalli-port-integration-test-network-tests-1](stories/dalli-port-integration-test-network-tests-1.md)                                                       | dalli   | 25    | 350     |
| [dalli-port-integration-test-network-tests-2](stories/dalli-port-integration-test-network-tests-2.md)                                                       | dalli   | 24    | 336     |
| [dalli-port-missing-tests-integration-test-numeric-flag-injection-and-m](stories/dalli-port-missing-tests-integration-test-numeric-flag-injection-and-m.md) | dalli   | 17    | 238     |
| [dalli-port-integration-test-pipelined-get-tests-1](stories/dalli-port-integration-test-pipelined-get-tests-1.md)                                           | dalli   | 16    | 224     |
| [dalli-port-integration-test-pipelined-get-tests-2](stories/dalli-port-integration-test-pipelined-get-tests-2.md)                                           | dalli   | 16    | 224     |
| [dalli-port-integration-test-pipelined-set-tests](stories/dalli-port-integration-test-pipelined-set-tests.md)                                               | dalli   | 12    | 168     |
| [dalli-port-missing-tests-integration-test-quiet-and-more](stories/dalli-port-missing-tests-integration-test-quiet-and-more.md)                             | dalli   | 25    | 350     |
| [dalli-port-integration-test-serializer-tests](stories/dalli-port-integration-test-serializer-tests.md)                                                     | dalli   | 6     | 84      |
| [dalli-port-integration-test-thundering-herd-tests-1](stories/dalli-port-integration-test-thundering-herd-tests-1.md)                                       | dalli   | 17    | 238     |
| [dalli-port-integration-test-thundering-herd-tests-2](stories/dalli-port-integration-test-thundering-herd-tests-2.md)                                       | dalli   | 17    | 238     |
| [dalli-port-missing-tests-integration-test-ttl-and-more](stories/dalli-port-missing-tests-integration-test-ttl-and-more.md)                                 | dalli   | 28    | 392     |
| [dalli-port-protocol-test-connection-manager-tests-1](stories/dalli-port-protocol-test-connection-manager-tests-1.md)                                       | dalli   | 23    | 322     |
| [dalli-port-protocol-test-connection-manager-tests-2](stories/dalli-port-protocol-test-connection-manager-tests-2.md)                                       | dalli   | 23    | 322     |
| [dalli-port-protocol-test-connection-manager-tests-3](stories/dalli-port-protocol-test-connection-manager-tests-3.md)                                       | dalli   | 22    | 308     |
| [dalli-port-protocol-test-key-regularizer-tests](stories/dalli-port-protocol-test-key-regularizer-tests.md)                                                 | dalli   | 23    | 322     |
| [dalli-port-protocol-test-request-formatter-tests-1](stories/dalli-port-protocol-test-request-formatter-tests-1.md)                                         | dalli   | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-2](stories/dalli-port-protocol-test-request-formatter-tests-2.md)                                         | dalli   | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-3](stories/dalli-port-protocol-test-request-formatter-tests-3.md)                                         | dalli   | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-4](stories/dalli-port-protocol-test-request-formatter-tests-4.md)                                         | dalli   | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-5](stories/dalli-port-protocol-test-request-formatter-tests-5.md)                                         | dalli   | 26    | 364     |
| [dalli-port-missing-tests-protocol-test-request-formatter-properties-an](stories/dalli-port-missing-tests-protocol-test-request-formatter-properties-an.md) | dalli   | 14    | 196     |
| [dalli-port-protocol-test-response-processor-tests-1](stories/dalli-port-protocol-test-response-processor-tests-1.md)                                       | dalli   | 24    | 336     |
| [dalli-port-protocol-test-response-processor-tests-2](stories/dalli-port-protocol-test-response-processor-tests-2.md)                                       | dalli   | 24    | 336     |
| [dalli-port-protocol-test-response-processor-tests-3](stories/dalli-port-protocol-test-response-processor-tests-3.md)                                       | dalli   | 24    | 336     |
| [dalli-port-protocol-test-response-processor-fuzz-tests](stories/dalli-port-protocol-test-response-processor-fuzz-tests.md)                                 | dalli   | 1     | 40      |
| [dalli-port-protocol-test-value-compressor-tests-1](stories/dalli-port-protocol-test-value-compressor-tests-1.md)                                           | dalli   | 21    | 294     |
| [dalli-port-protocol-test-value-compressor-tests-2](stories/dalli-port-protocol-test-value-compressor-tests-2.md)                                           | dalli   | 20    | 280     |
| [dalli-port-protocol-test-value-marshaller-tests](stories/dalli-port-protocol-test-value-marshaller-tests.md)                                               | dalli   | 27    | 378     |
| [dalli-port-protocol-test-value-serializer-tests-1](stories/dalli-port-protocol-test-value-serializer-tests-1.md)                                           | dalli   | 16    | 224     |
| [dalli-port-protocol-test-value-serializer-tests-2](stories/dalli-port-protocol-test-value-serializer-tests-2.md)                                           | dalli   | 16    | 224     |
| [dalli-port-missing-tests-test-cache-result-and-more](stories/dalli-port-missing-tests-test-cache-result-and-more.md)                                       | dalli   | 25    | 350     |
| [dalli-port-missing-tests-test-deadline-and-more](stories/dalli-port-missing-tests-test-deadline-and-more.md)                                               | dalli   | 13    | 182     |
| [dalli-port-test-instrumentation-tests](stories/dalli-port-test-instrumentation-tests.md)                                                                   | dalli   | 29    | 406     |
| [dalli-port-test-key-manager-tests-1](stories/dalli-port-test-key-manager-tests-1.md)                                                                       | dalli   | 21    | 294     |
| [dalli-port-test-key-manager-tests-2](stories/dalli-port-test-key-manager-tests-2.md)                                                                       | dalli   | 21    | 294     |
| [dalli-port-missing-tests-test-pipelined-deleter-and-more](stories/dalli-port-missing-tests-test-pipelined-deleter-and-more.md)                             | dalli   | 16    | 224     |
| [dalli-port-test-rack-session-tests](stories/dalli-port-test-rack-session-tests.md)                                                                         | dalli   | 28    | 392     |
| [dalli-port-test-socket-tests-1](stories/dalli-port-test-socket-tests-1.md)                                                                                 | dalli   | 19    | 266     |
| [dalli-port-test-socket-tests-2](stories/dalli-port-test-socket-tests-2.md)                                                                                 | dalli   | 19    | 266     |
| [dalli-port-test-strict-warnings-tests](stories/dalli-port-test-strict-warnings-tests.md)                                                                   | dalli   | 16    | 224     |
| [dalli-fix-wrong-describe-tests](stories/dalli-fix-wrong-describe-tests.md)                                                                                 | dalli   | 1     | 30      |
| [dalli-api-missing-cache-result-and-more](stories/dalli-api-missing-cache-result-and-more.md)                                                               | dalli   | 16    | 320     |
| [dalli-api-missing-instrumentation-and-more](stories/dalli-api-missing-instrumentation-and-more.md)                                                         | dalli   | 14    | 280     |
| [dalli-api-pipelined-deleter](stories/dalli-api-pipelined-deleter.md)                                                                                       | dalli   | 8     | 160     |
| [dalli-api-pipelined-getter](stories/dalli-api-pipelined-getter.md)                                                                                         | dalli   | 15    | 300     |
| [dalli-api-pipelined-setter](stories/dalli-api-pipelined-setter.md)                                                                                         | dalli   | 8     | 160     |
| [dalli-api-protocol-connection-manager](stories/dalli-api-protocol-connection-manager.md)                                                                   | dalli   | 16    | 320     |
| [dalli-api-protocol-connection-manager-2](stories/dalli-api-protocol-connection-manager-2.md)                                                               | dalli   | 16    | 320     |
| [dalli-api-protocol-connection-manager-3](stories/dalli-api-protocol-connection-manager-3.md)                                                               | dalli   | 16    | 320     |
| [dalli-api-missing-protocol-held-replies-and-more](stories/dalli-api-missing-protocol-held-replies-and-more.md)                                             | dalli   | 16    | 320     |
| [dalli-api-protocol-response-buffer](stories/dalli-api-protocol-response-buffer.md)                                                                         | dalli   | 8     | 160     |
| [dalli-api-protocol-response-processor](stories/dalli-api-protocol-response-processor.md)                                                                   | dalli   | 16    | 320     |
| [dalli-api-protocol-response-processor-2](stories/dalli-api-protocol-response-processor-2.md)                                                               | dalli   | 16    | 320     |
| [dalli-api-protocol-response-processor-3](stories/dalli-api-protocol-response-processor-3.md)                                                               | dalli   | 14    | 280     |
| [dalli-api-protocol-value-compressor](stories/dalli-api-protocol-value-compressor.md)                                                                       | dalli   | 1     | 40      |
