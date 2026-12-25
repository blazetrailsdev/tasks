---
title: "dalli: a multi-key write stops at the first server that fails"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: ["dalli"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

`Client#pipelinedSets` and `#pipelinedDeletes` (`packages/dalli/lib/client.ts`)
send to every server at once and let each request fail by itself
(`Promise.allSettled(requests)`), so each failing server counts a failure and
can be marked down in the same call.

Upstream finishes the servers one after another and the first `NetworkError`
stops the rest: `finish_requests`
(`vendor/dalli/v5.5.0/lib/dalli/pipelined_setter.rb`,
`vendor/dalli/v5.5.0/lib/dalli/pipelined_deleter.rb`). The servers it did not
reach count no failure and stay up.

The difference shows in `gives up on multi-writes to a server that drops the
connection before replying`
(`vendor/dalli/v5.5.0/test/integration/test_network.rb`). Without failover,
upstream's `set_multi` marks one server down and the `delete_multi` after it, on
the same client, raises `NetworkError` from the other. In trails both servers
are down by then and `deleteMulti` raises `RingError`. The port in
`packages/dalli/test/integration/test-network.test.ts` therefore uses a new
client for each call.

Awaiting the servers in turn would fix it but cost a round trip per server; write
to every server first, as `make_set_requests` does, then read each reply in turn.

## Acceptance criteria

- [ ] When several servers fail in one `setMulti` or `deleteMulti`, only the
      first one read counts a failure.
- [ ] The requests to the servers are still written before any reply is awaited.
- [ ] The ported test runs `setMulti` and `deleteMulti` on one client, as
      upstream does.
