---
title: "The Node handler writes the bytes of a binary String body"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

Found by the port in RFC 0409. A Ruby String that is not valid UTF-8 is a JS string whose bad bytes are lone surrogates (`packages/ruby-compat/lib/string/bytes.ts`, `strNew` / `b`), and redis-client answers a binary value that way. `packages/rackup/lib/handler/node.ts:366-371` and `:388` hand such a chunk to `res.end` / `res.write`, which encode a lone surrogate as `EF BF BD`. The `content-length` at `:368` counts the wrong bytes too, as do the `socket.write` arms at `:509-512`. Rack handlers in Ruby write `chunk`'s own bytes.

Reproduction: serve `[200, {}, [strNew(gzipSync("hello"))]]` through `Node.run` and fetch it. Sent `1f8b0800…`, received `1fefbfbd0800…` on `0.1.0-alpha0.19`.

## Acceptance criteria

- [ ] The reproduction is a test and the client receives the bytes that were sent, in the array, streaming and hijack arms.
- [ ] `content-length` is the chunk's Ruby `bytesize`.
- [ ] A chunk with no lone surrogate takes no measurably slower path.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran the reproduction: 25 bytes sent as `1f8b08…`, 39 bytes received as `1fefbfbd08…`.
