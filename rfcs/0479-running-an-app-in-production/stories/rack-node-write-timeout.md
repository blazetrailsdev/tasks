---
title: "rack-node-write-timeout"
status: draft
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

A client that stops reading its response holds its pool thread, and with the default `force_shutdown_after` of -1 it holds a shutdown open without limit when there are no cluster workers. In `packages/rackup/lib/handler/node.ts`, `service` waits for `drain` with no timeout, and a buffered `res.end` is never given up either; `Node.shutdown` then waits for the connection to close.

Puma raises `ConnectionError` once the socket has not been writable for `WRITE_TIMEOUT`, 10 seconds (`vendor/puma/v8.0.2/lib/puma/const.rb:110`, used in `vendor/puma/v8.0.2/lib/puma/response.rb` by `fast_write_str` and `fast_write_response`).

Found in review of trails#12210.

## Acceptance criteria

- [ ] A response whose client has not read for `WRITE_TIMEOUT` seconds is given up and its connection closed, for a streamed body, a buffered body and an upgrade response.
- [ ] A test: after SIGTERM, a server with such a client exits. It fails on the current code.
