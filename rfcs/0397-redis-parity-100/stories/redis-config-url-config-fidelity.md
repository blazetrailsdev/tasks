---
title: "redis: Config parses url, db and protocol as redis-client's URLConfig does"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: [port-redis-client-and-rebase-redis-on-it]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:18Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`Config`'s constructor in `packages/redis/lib/client.ts` parses `url` inline (the `const url = options.url` block) and departs from redis-client's `URLConfig` (gem 0.24.0 `lib/redis_client/url_config.rb`) and `Config#initialize` (`lib/redis_client/config.rb:186-216`). Seen while working on trails#11711.

- A `unix:` url overwrites an explicit `path` option. Ruby is `path ||= url_config.path` (`config.rb:200-208`).
- `?db=N` is ignored, so `unix:///redis.sock?db=3` connects to db 0. Ruby reads the query on both schemes (`url_config.rb:28-41`).
- `redis://secret@host` sets `username: "secret"` and no password. Ruby treats a user with no password as the password (`url_config.rb:43-53`).
- A `unix:` url drops its host part. Ruby is `File.join(*[uri.host, uri.path].compact)` (`url_config.rb:61-65`), and a url with no scheme is a unix path (`:19`).
- An unknown scheme raises `Invalid URL: ...`. Ruby raises `Unknown URL scheme: ...` (`:22`).
- `db: "abc"` becomes `NaN` and `protocol: 4` is accepted. Ruby raises `ArgumentError` for both (`config.rb:47-51,65-68`).

## Acceptance criteria

- [ ] URL parsing converges on `URLConfig`: each case above answers what Ruby does, with the same error class and message.
- [ ] `db` and `protocol` raise redis-client's `ArgumentError` messages.
- [ ] A test covers each case and fails without the change.
