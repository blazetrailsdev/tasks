---
title: "redis-client: port RubyConnection and ConnectionMixin"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-connection
packages: [redis-client]
deps:
  [
    redis-client-resp3-and-buffered-io,
    redis-client-common-and-call,
    ruby-compat-unix-socket-and-socket-tcp,
    ssl-context-setup-applies-cert-key-ciphers-verify-hostname,
  ]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`lib/redis_client/ruby_connection.rb` (200 lines) and `connection_mixin.rb` (164). It opens the TCP, Unix or TLS socket and drives the RESP3 codec. TLS needs client certificates, which `SSLContext#_setup` drops today.

## Acceptance criteria

- [ ] Both files are ported and registered as the default `:ruby` driver.
- [ ] TCP, Unix-socket and TLS connections work against a real server, including TLS with a client certificate.
- [ ] A failed connect or handshake raises `CannotConnectError` with the underlying error's own message.
- [ ] An idle open client does not hold the Node process open longer than ioredis did.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
