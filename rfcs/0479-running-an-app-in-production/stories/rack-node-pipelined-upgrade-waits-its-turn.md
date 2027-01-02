---
title: "An upgrade pipelined behind a slow response waits its turn"
status: ready
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

An upgrade request pipelined behind a request that is still being answered is answered first, and the earlier response is lost. Measured after trails#12210, with `GET /slow` (the app takes 0.9 s) and `GET /upgr` with `Upgrade: x` sent in one write:

- No body, or a complete 5-byte body: the client gets only the response to `/upgr`, then the connection closes after 3-6 ms. `/slow` gets no response.
- A body that stalls, with `firstDataTimeout: 0.3`: the client gets only a 408 for `/upgr`, then the connection closes.

In `packages/rackup/lib/handler/node.ts`, `Node.start`'s `upgrade` listener runs `Node#upgrade` at once. That writes straight to the socket and then closes it, while `res` of the earlier request is still unfinished. The body timeout there also starts at once, unlike the one in `readBody`, which waits for the earlier response.

Puma reads and answers one request of a connection at a time (`vendor/puma/v8.0.2/lib/puma/server.rb:490-540`), so a hijacking request is not started before the previous response has been written.

## Acceptance criteria

- [ ] An upgrade request is started only after the earlier responses on its connection have been written, and its body timeout starts then.
- [ ] Tests for an upgrade behind a slow response, without a body and with a complete body: both responses arrive in order. They fail on the current code.
- [ ] A test that an upgrade behind a slow response whose body stalls gets its 408 after the earlier response.
