---
title: "pg: sslcrl, require_auth, requirepeer and the other unread libpq parameters act or raise"
status: ready
updated: 2027-01-01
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

`packages/pg/lib/connection.ts` (`CONNINFO_OPTIONS`) accepts these libpq parameters, and nothing in `packages/pg/lib/engine/node-pg.ts` reads them, so each is ignored without an error:

- `sslcrl`, `sslcrldir`: a revoked server certificate is accepted.
- `ssl_min_protocol_version`, `ssl_max_protocol_version`: the TLS version range is Node's.
- `require_auth`: a server may ask for any authentication method, cleartext included.
- `requirepeer`: the owner of a Unix socket's server process is not checked.
- `sslnegotiation=direct`, `target_session_attrs`, `load_balance_hosts`.
- `sslcertmode=require`: libpq fails when the server does not ask for the client certificate.

Rails passes every key of `PG::Connection.conndefaults_hash` on to `PG.connect` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql_adapter.rb`, `def initialize`), so each can be set in `database.yml`. `sslrootcert`, `sslcert`, `sslkey` and `channel_binding` were handled by `pg-tls-file-and-channel-binding-params-reach-the-engine`.

## Acceptance criteria

- [ ] Each parameter above behaves as in libpq, or raises `PG::ConnectionBad` where node-pg cannot enforce it.
- [ ] A test for each one fails on the current code.
