---
title: "dalli-routing-token-and-tombstone-upstream-tests-remainder"
status: closed
updated: 2026-12-21
rfc: "0371-dalli"
cluster: null
packages: ["dalli"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Re-owned by RFC 0398 (2026-12-21): routing tokens move to dalli-routing-tokens-in-ring, and tombstones get a PERMANENT-SKIP in dalli-tombstone-tests-permanent-skip."
---

## Context

Upstream tests for `Dalli::Client#validate_routing_tokens!` / `#validate_delete_options!` that trails#11417 ported the code for but left out under its LOC ceiling. Every method they call exists in `packages/dalli/lib/client.ts`:

- `vendor/dalli/v5.5.0/test/integration/test_routing_tokens.rb`: "returns nil on a miss with routing tokens" (`:37`), "get_cas returns the usual [value, cas] tuple with routing tokens" (`:54`), "accepts routing tokens and adjusts the counter, return shape unchanged" (`:133`) and "cas accepts routing tokens" (`:148`). Working ports of these four are in trails commit 91cb794099.
- `vendor/dalli/v5.5.0/test/integration/test_routing_tokens.rb:80-100` "accepts routing tokens without changing return shape" (set / add / replace) and `:102-115` "set_cas and replace_cas accept routing tokens"; home is `packages/dalli/test/integration/test-routing-tokens.test.ts`.
- `vendor/dalli/v5.5.0/test/integration/test_tombstone.rb:193-275`, the `delete` cases under "tombstone_ttl without invalidate" and "non-integer tombstone_ttl"; home is `packages/dalli/test/integration/test-tombstone.test.ts`. `packages/dalli/test/client.trails.test.ts` covers the two messages only, not that the connection stays open.

`p_token`, `l_token`, `invalidate` and `tombstone_ttl` are validated but never sent: `Protocol::Base` in `packages/dalli/lib/protocol/base.ts` writes memjs binary frames, which have no such flags. So `delete(key, { invalidate: true })` removes the item outright where dalli 5 leaves a stale tombstone (`vendor/dalli/v5.5.0/lib/dalli/protocol/request_formatter.rb`). Sending them needs the meta protocol, `port-dalli-protocol-layer-and-drop-memjs`.

## Acceptance criteria

- The tests listed above are ported under their upstream names and pass against a live memcached.
- Until the meta protocol lands, `delete` with `invalidate: true` does not silently hard-delete: it raises `NotImplementedError`, as the port's other unbound arms do, or the operator rules otherwise.
