---
title: "BufferedIO reuses its grown buffer when a large reply's first chunk is short"
status: in-progress
updated: 2026-12-26
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11888
claim: "2026-12-26T14:14:41Z"
assignee: "redis-cache-store-unpooled-distributed-over-sentinels"
blocked-by: null
closed-reason: null
---

## Context

trails#11878 made `BufferedIO` reuse the buffer it grew for a large reply
(`_grown`, `packages/redis-client/lib/ruby-connection/buffered-io.ts`, `fillBuffer`
and `_append`): a 1 MB `GET` went from 3.43 ms to 2.85 ms CPU, against 2.89 ms for
ioredis, measured over loopback.

`fillBuffer` drops `_grown` when the first chunk of a reply is shorter than
`_chunkSize`, so a run of small replies does not keep a large buffer alive. Off
loopback, the first read of a large reply can also be short (one TCP segment is
about 1.4 KB, `_chunkSize` is 4096). The reuse is then lost and each reply
allocates again. This was raised in review and has not been measured.

The gem reads into the same String each time:
`vendor/redis-client/v0.32.0/lib/redis_client/ruby_connection/buffered_io.rb:208-222`
passes `@buffer` to `read_nonblock`.

## Acceptance criteria

- A 1 MB `GET` is measured on a link where the first read is short (a real
  network, or a proxy that splits the reply), with and without the reuse.
- If the reuse is lost there, a large reply whose first chunk is short reuses the
  buffer, and a small reply after a large one still releases it. Both are tested
  in `buffered-io.trails.test.ts`.
- If the measurement shows no loss, the numbers are recorded in this story and it
  is closed.
- A small `GET` and a 1,000-command pipeline are not slower.
