---
title: "dalli: unskip large-multi-get and multi-key-lost-server integration tests"
status: in-progress
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps:
  - dalli-client-set-multi-delete-multi-get-multi-cas
  - dalli-exclude-wire-layer-from-parity
  - dalli-client-get-with-metadata-partial
  - dalli-client-quiet-multi-over-memjs
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11803
claim: "2026-12-24T15:44:29Z"
assignee: "dalli-port-large-multi-get-and-lost-server-integration-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

trails#11673 added these files with empty `it.skip` bodies. Port the bodies. Tests about dalli's own send buffer or reply framing exercise the excluded wire layer and become `PERMANENT-SKIP`.

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-large-multi-get.test.ts`: all 15 tests
- `integration/test-multi-key-lost-server.test.ts`: all 12 tests

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
