---
title: "redis: a failed TLS handshake raises with its own message"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: [port-redis-client-and-rebase-redis-on-it]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:26Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

redis-client raises `CannotConnectError` with the `SSLError`'s own message (gem 0.24.0 `lib/redis_client/ruby_connection.rb:157-159`). In `packages/redis/lib/client.ts`, `Client#connect` and `Client#pubsub` take the message from the rejected ioredis `connect()`, which is "Connection is closed." for every handshake failure. The real cause, such as "certificate verify failed (hostname mismatch)" from `_tlsOptions`, only reaches ioredis's `error` event and is lost. From the review of trails#11687.

## Acceptance criteria

- [ ] A failed TLS handshake raises `CannotConnectError` with the underlying error's message, from both `connect` and `pubsub`.
- [ ] A test asserts the message for an untrusted certificate and for a hostname mismatch.
