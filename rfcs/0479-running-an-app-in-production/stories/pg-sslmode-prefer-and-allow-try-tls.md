---
title: "pg: sslmode prefer (the default) and allow try TLS as libpq does"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["pg"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`sslmode` defaults to `prefer`, as in libpq (`packages/pg/lib/connection.ts:1748`), and `PG::Connection.connect_to_hosts` merges `conndefaults` into every connection (`vendor/pg/v1.6.3/lib/pg/connection.rb:922-952`). In libpq, `prefer` tries TLS first and falls back to an unencrypted connection; `allow` tries unencrypted first, then TLS.

`_clientConfig` (`packages/pg/lib/engine/node-pg.ts:224-235`) has arms for `disable`, `require`, `verify-ca` and `verify-full` only. For `prefer` and `allow`, `ssl` stays `undefined`, so trails never tries TLS. An app that does not set `sslmode` connects unencrypted to a server that offers TLS, where Rails would be encrypted, and is refused by a server that requires TLS (Neon, Netlify Database, `hostssl`-only `pg_hba.conf`).

The engine already walks a list of attempts in `_connectStart`, which is where libpq's retry with the other mode belongs.

## Acceptance criteria

- `sslmode=prefer`, and no `sslmode`, connect over TLS where the server offers it, without checking the certificate, and unencrypted where it answers `N`.
- `sslmode=allow` connects unencrypted, and retries over TLS when the server refuses that.
- Neither tries TLS on a Unix socket, as libpq does not.
- Tests cover a server that offers TLS and one that does not; the `prefer` one fails on the current code.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran against a local listener that records the first packet: with no `sslmode`, and with `prefer`, trails sends a plain startup message. With `require` it sends an SSLRequest.
