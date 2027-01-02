---
title: "rack-node-first-data-timeout-on-keep-alive"
status: ready
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`first_data_timeout` closes a new connection whose headers stop arriving, but not a second request on a keep-alive connection. In `packages/rackup/lib/handler/node.ts`, `Node.start` arms the socket timeout in its `connection` listener; once a response has been sent, Node arms `server.keepAliveTimeout` (65 s by default) instead. So a client that sends `GET /pl` as its second request and stops is closed after 65 seconds, or by `headersTimeout`.

Puma's reactor switches the client to `@first_data_timeout` as soon as any data of the next request arrives (`vendor/puma/v8.0.2/lib/puma/server.rb:321-329`). Node's HTTP server reports nothing when the first bytes of a request arrive, and a `data` listener takes the socket off its fast path, so the port needs another way to see them. Lowering `server.headersTimeout` is not the same: it limits the whole header block, where Puma's timeout restarts with each read.

Found in review of trails#12210.

## Acceptance criteria

- [ ] A second request whose headers stop arriving is closed after `first_data_timeout`, while an idle keep-alive connection still lives for `persistent_timeout`.
- [ ] A test for both, which fails on the current code.
- [ ] Throughput on keep-alive connections does not drop measurably.
