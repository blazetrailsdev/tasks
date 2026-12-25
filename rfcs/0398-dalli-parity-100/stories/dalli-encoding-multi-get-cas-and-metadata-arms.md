---
title: "dalli-encoding-multi-get-cas-and-metadata-arms"
status: done
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps:
  - dalli-client-set-multi-delete-multi-get-multi-cas
  - dalli-client-get-with-metadata-partial
deps-rfc: []
est-loc: null
priority: null
pr: trails#11742
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

`returns binary and Unicode keys with the caller's encoding` (vendor/dalli/v5.5.0/test/integration/test_encoding.rb, `MULTI_GETS` loop) runs once per multi-get method. trails#11701 ported the two `get_multi` arms in packages/dalli/test/integration/test-encoding.test.ts. The other four are skipped because `MULTI_GETS` (packages/dalli/test/helper.ts) holds `null` for them: the two `get_multi_cas` arms need `dalli-client-set-multi-delete-multi-get-multi-cas`, and the two `get_multi_with_metadata` arms need `dalli-client-get-with-metadata-partial`.

## Acceptance criteria

- [ ] `MULTI_GETS` has a function for each `get_multi_cas` and `get_multi_with_metadata` entry.
- [ ] The four skipped arms in `test-encoding.test.ts` run, and their `BLOCKED:` line is gone.
