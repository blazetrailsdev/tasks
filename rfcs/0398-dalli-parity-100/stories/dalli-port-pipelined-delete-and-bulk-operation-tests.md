---
title: "dalli: port pipelined-delete and the remaining set_multi/delete_multi tests"
status: in-progress
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity", "dalli-client-set-multi-delete-multi-get-multi-cas"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11822
claim: "2026-12-24T21:14:31Z"
assignee: "dalli-port-pipelined-delete-and-bulk-operation-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Tests of `set_multi` and `delete_multi` that `dalli-client-set-multi-delete-multi-get-multi-cas` leaves out to keep its size down. They come from several upstream files.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_operations.rb` (9)
  - sets multiple key-value pairs
  - accepts a TTL parameter
  - handles empty hash gracefully
  - works with complex values
  - works with raw option
  - deletes multiple keys
  - handles empty array gracefully
  - handles non-existent keys gracefully
  - deletes only specified keys
- `test_instrumentation.rb` (2)
  - includes multiple keys for set_multi with :include
  - includes keys for delete_multi with :include
- `integration/test_raw_request.rb` (1)
  - round-trips through set_multi and get_multi
- `integration/test_auto_created_keys.rb` (1)
  - ignores replies for keys that were not requested, with verify_reply_keys
- `integration/test_encoding.rb` (1)
  - set_multi stores UTF-8, binary and UTF-16 values together
- `integration/test_pipelined_delete.rb` (13)
  - deletes multiple keys
  - handles empty array
  - handles non-existent keys
  - only deletes specified keys
  - handles Unicode and space keys
  - handles large batch
  - returns the number of keys that were deleted
  - does not count keys that were not found
  - retries on a transient (retryable) network error and returns the real count
  - raises Dalli::NetworkError on a terminal (non-retryable) network error
  - aggregates the number of keys deleted per server
  - does not count keys that were not found
  - does not count keys that fail to enqueue

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
