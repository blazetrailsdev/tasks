---
title: "dalli: port integration/test_pipelined_get.rb"
status: in-progress
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps:
  [
    "dalli-exclude-wire-layer-from-parity",
    "dalli-client-get-multi-yielding",
    "dalli-client-quiet-multi-over-memjs",
  ]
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

Make `get_multi` read pipelined over memjs. Tests that call `pipeline_response_setup` or `pipeline_abort`, which belong to the excluded wire layer, get a `PERMANENT-SKIP`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_pipelined_get.rb` (23)
  - supports pipelined get
  - raises NetworkError when called before pipeline_response_setup
  - raises NetworkError when called after pipeline_abort
  - lets an exception raised by the block reach the caller, without retrying
  - returns every value and keeps the connection aligned when a key is long once base64-encoded
  - returns one entry per key, under the caller's key, for long and repeated keys
  - returns replies read while sending a large batch under the caller's keys
  - returns an empty value without cutting off the rest of its server
  - returns every value, in both hash and block form, across servers
  - strips the namespace from returned keys
  - still returns real CAS values from get_multi_cas
  - stays in step when the block raises
  - stays in step when the block raises from get_multi_cas
  - stays in step when the block breaks
  - stays in step when a Timeout.timeout fires during the get_multi
  - stays in step when a value cannot be deserialized
  - raises and stays in step when the block makes a request to the same server
  - keeps the connection open when the get_multi completes
  - raises from get_multi
  - raises from get_multi with a block, after yielding the other values
  - raises from get_multi_cas
  - raises when the value is read while the requests are being sent
  - works with chunked requests

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
