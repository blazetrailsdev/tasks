---
title: "ruby-compat: UNIXSocket, Socket.tcp and the setsockopt options redis-client sets"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: sidekiq-prerequisites
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`RubyConnection#connect` (redis-client `lib/redis_client/ruby_connection.rb:114-135`) opens `UNIXSocket.new(path)` or `Socket.tcp(host, port, connect_timeout:)`, sets `TCP_NODELAY`, and enables keep-alive with `TCP_KEEPIDLE`, `TCP_KEEPINTVL` and `TCP_KEEPCNT` (`:178-193`). `packages/ruby-compat/lib/socket.ts` has `TCPSocket.open` only. `HttpConnectOptions` (`packages/ruby-compat/lib/http-adapter.ts`) takes `host` and `port` with no `path` and no connect timeout.

## Acceptance criteria

- [ ] `UNIXSocket` connects to a stream socket path and raises `Errno::ENOENT` / `Errno::ECONNREFUSED` as Ruby does.
- [ ] `Socket.tcp` takes `connectTimeout` and raises `Errno::ETIMEDOUT` when it expires.
- [ ] `setsockopt` covers the five options above over `setNoDelay` and `setKeepAlive({ enable, initialDelay, interval, count })`; any other option raises rather than being ignored.
- [ ] Tests connect over a real Unix socket and a real TCP socket, and cover each error.
