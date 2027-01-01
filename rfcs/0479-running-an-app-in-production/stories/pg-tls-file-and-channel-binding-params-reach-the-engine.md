---
title: "pg: sslrootcert, sslcert, sslkey and channel_binding reach the connection"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["pg"]
deps: ["pg-sslmode-prefer-and-allow-try-tls"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12172
claim: "2027-01-01T17:21:44Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

## Context

Rails accepts libpq's TLS parameters in `database.yml` and passes them to `PG.connect`: `PostgreSQLAdapter#initialize` keeps every key of `PG::Connection.conndefaults_hash`. `postgresql_rake_test.rb:408` and `dbconsole_test.rb:48` (`vendor/rails/v8.1.4.1/activerecord/test/cases/adapters/postgresql/`) configure `sslmode: "verify-full", sslcert:, sslkey:, sslrootcert:`.

trails lists them as valid keywords (`packages/pg/lib/connection.ts:1625` `channelBinding`, `:1678` `sslcert`, `:1679` `sslkey`, `:1687` `sslrootcert`), but `_clientConfig` (`packages/pg/lib/engine/node-pg.ts:214-250`) reads none of them, so they are ignored without an error:

- `sslrootcert`: `verify-ca` and `verify-full` trust only Node's default CAs, so a server with a private CA (Amazon RDS, a self-hosted server) cannot be verified. libpq also reads `~/.postgresql/root.crt` by default, and `sslrootcert=system` means the system CAs.
- `sslcert` / `sslkey`: no client certificate is sent, so `cert` authentication fails.
- `channel_binding=require`: libpq refuses a server without SCRAM channel binding; trails connects anyway. Netlify Database's own URL carries this parameter. node-pg has `enableChannelBinding`.

trails#12040 made the certificate name check follow libpq. It added no test for `verify-full` with only `hostaddr`, which libpq refuses because there is no host name to check.

## Acceptance criteria

- `sslrootcert`, `sslcert` and `sslkey` reach the TLS connection, as files, and a missing file raises `PG::ConnectionBad`.
- `channel_binding` `disable`, `prefer` and `require` behave as in libpq, or `require` raises where node-pg cannot enforce it.
- A test connects with `verify-full` to a server whose certificate only `sslrootcert` trusts; it fails on the current code. `packages/pg/test/support/ssl/` holds a certificate to use.
- A test covers `verify-full` with only `hostaddr` being refused.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `_clientConfig` (`packages/pg/lib/engine/node-pg.ts:218-249`) still reads `sslmode`, `sslsni` and `requiressl` only.

It follows `pg-sslmode-prefer-and-allow-try-tls`, which reshapes the same function.
