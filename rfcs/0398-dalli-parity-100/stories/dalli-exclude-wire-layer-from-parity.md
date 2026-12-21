---
title: "dalli: exclude the meta wire layer from parity and record the memjs ruling"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli", "parity"]
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Register dalli's wire layer in `packages/parity/lib/unported-files/index.ts` (`package: "dalli"`), so `parity:api` and `parity:test` stop counting it, and write the `docs/porting/out-of-scope.md` section that the rest of this RFC cites.

Sources to exclude (`vendor/dalli/v5.5.0/lib/dalli/`): `socket.rb`, `protocol/meta.rb`, `protocol/connection_manager.rb`, `protocol/request_formatter.rb`, `protocol/response_processor.rb`, `protocol/response_buffer.rb`, `pipelined_getter.rb`, `pipelined_setter.rb`, `pipelined_deleter.rb`.

Test files to exclude (`vendor/dalli/v5.5.0/test/`), 355 missing tests in all: `test_socket.rb` (38), `protocol/test_connection_manager.rb` (68), `protocol/test_request_formatter.rb` (146), `protocol/test_request_formatter_properties.rb` (4), `protocol/test_response_buffer.rb` (10), `protocol/test_response_processor.rb` (72), `protocol/test_response_processor_fuzz.rb` (1), `test_pipelined_getter.rb` (8), `test_pipelined_setter.rb` (4), `test_pipelined_deleter.rb` (4).

The TS already ported for parts of this layer (`protocol/held-replies.ts`, `protocol/response-buffer.ts`, `protocol/connection-manager.ts`) stays in place; the operator chose to keep it.

The 25 receipts under `packages/dalli` read `CONVERGEABLE dalli-exclude-wire-layer-from-parity` since trails#11680. Turn each into a permanent receipt that cites the new section: once this story is done, a `CONVERGEABLE` receipt naming it fails `scripts/stale-story-references.test.ts`.

Skipped tests also name this story, or the closed `dalli-api-pipelined-getter`, as their `BLOCKED:` reason. Repoint each to the story that will unskip it:

- `integration/test-multi-key-lost-server.test.ts`, `integration/test-large-multi-get.test.ts`: `dalli-port-large-multi-get-and-lost-server-integration-tests`
- `integration/test-metadata-network-errors.test.ts`: `dalli-client-get-with-metadata-partial`
- `integration/test-namespace-retry.test.ts`: `dalli-client-fetch-with-lock-add-emulation`
- `integration/test-namespace-and-key.test.ts`: `dalli-client-get-with-metadata-partial`
- `integration/test-cas.test.ts`: `dalli-client-set-multi-delete-multi-get-multi-cas` ("supports multi-get with CAS") and `dalli-client-quiet-multi-over-memjs` ("raises inside a quiet block…")

Add a `scopedSkipGroups` entry in `packages/parity/lib/conventions.ts` for these 24 members. Each one drives meta pipelining or reaches into the excluded files:

- `protocol/base.rb`: `flushed_write`, `sock`, `pipeline_response_setup`, `pipeline_next_responses`, `pipeline_abort`, `pipeline_timed_out!`, `pipeline_complete?`, `held_replies?`, `verify_pipelined_state`, `pipelined_get`, `pipelined_get_interleaved`, `drain_pipeline_responses`, `response_buffer`, `expect_reply_keys`, `unexpected_reply_key?`, `reply_key_form`, `abandon_pipeline`, `finish_pipeline`, `reconnect_on_pipeline_complete!`, `raise_pipeline_closed`, `clear_pipeline`
- `client.rb`: `pipelined_getter`, `pipelined_setter`, `pipelined_deleter`

## Acceptance criteria

- [ ] `unported-files` entries for every source and test file listed, each with a `reason` that cites the new section.
- [ ] The `scopedSkipGroups` entry covers every member listed above.
- [ ] `docs/porting/out-of-scope.md` gains a section titled "dalli's wire layer is memjs", which states the ruling and lists the emulated client methods.
- [ ] No `CONVERGEABLE` or `BLOCKED:` line under `packages/dalli` names this story, `dalli-api-pipelined-getter` or `port-dalli-protocol-layer-and-drop-memjs`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists the excluded files.
