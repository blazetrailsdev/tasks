---
title: "redis-client-large-bulk-replies-slower-than-ioredis"
status: claimed
updated: 2026-12-26
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-26T03:44:41Z"
assignee: "redis-client-large-bulk-replies-slower-than-ioredis"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/redis` runs on the port of redis-client since RFC 0408 replaced
ioredis. A 1,000-command pipeline got about 4 times faster and a small `GET` is
level, but a `GET` of a 1 MB string got slower. Medians against Redis 8 on
localhost, on a busy machine:

| Build        | CPU per call  | Wall per call |
| ------------ | ------------- | ------------- |
| ioredis      | 2.5 to 3.1 ms | 1.2 to 1.9 ms |
| redis-client | 3.3 to 3.6 ms | 1.8 to 2.3 ms |

`BufferedIO#fillBuffer` (`packages/redis-client/lib/ruby-connection/buffered-io.ts`)
reads one chunk of the socket at a time and `_append` copies each one into the
grown buffer, and `_decode` then copies the reply again into a string. Ruby reads
up to `[remaining, @chunk_size].max` bytes at once
(`vendor/redis-client/v0.32.0/lib/redis_client/ruby_connection/buffered_io.rb:208-271`,
`fill_buffer`), so it makes far fewer passes for one large reply.

The cause above is a reading of the code, not a profile. Profile it first.

## Acceptance criteria

- [ ] A CPU profile of the 1 MB `GET` names where the time goes.
- [ ] The 1 MB `GET` is within 20% of the ioredis numbers above, measured on the
      same machine in the same run, or the story records why it cannot be.
- [ ] A small `GET` and the 1,000-command pipeline do not get slower.
- [ ] `packages/redis-client/test/redis-client/buffered-io.test.ts` still passes.
