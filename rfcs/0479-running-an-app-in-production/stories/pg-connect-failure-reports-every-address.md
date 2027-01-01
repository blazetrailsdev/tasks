---
title: "pg: a failed connect reports every address it tried, not only the last"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["pg"]
deps: ["pg-sslmode-prefer-and-allow-try-tls"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12172
claim: "2027-01-01T17:21:44Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

## Context

When every address of a host fails, `PG::Connection.new` reports only the last failure.

`PG::Connection#polling_loop` raises with `error_message` (`vendor/pg/v1.6.3/lib/pg/connection.rb:748-752`), and its doc says `PG::ConnectionBad is raised with details to all connection attepts` (`:683`). libpq's message holds one line per address, each as `connection to server at "host" (ip), port N failed: reason`.

trails collects every message in `_errorMessage` (`packages/pg/lib/connection.ts` `_connectStart`), then drops them: `pollingLoop` throws `engine.pgError(this, this._connectError, ConnectionBad)` (`packages/pg/lib/connection.ts:1015-1016`), and `_connectError` is only the last attempt's.

Found in trails#12040, deploying to Netlify Database. Each IPv4 address was refused with `Endpoint ID is not specified ... SNI`, then each IPv6 address failed with `connect ENETUNREACH`. Only the ENETUNREACH was reported, which hid the real cause.

## Acceptance criteria

- With more than one failed address, the `PG::ConnectionBad` message holds every attempt's reason, in order, as `polling_loop` raises it.
- Each line names the host, address and port in libpq's form.
- The `_connectError` arm is gone, or keeps only what a trails caller needs from it (the `cause`, or the SQLSTATE class `translate_exception` reads), stated by a test.
- A test with two addresses that fail for different reasons sees both; it fails on the current code.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with `host: "a,b"` and `hostaddr: "127.0.0.1,127.0.0.2"`, where the first address accepts and closes, and the second refuses. The message was only `connect ECONNREFUSED 127.0.0.2:1`.

It follows `pg-sslmode-prefer-and-allow-try-tls`, whose second attempt per address adds more lines to the same message.
