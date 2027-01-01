---
title: "mysql2-client-unset-ssl-mode-tries-tls"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`Mysql2::Client#initialize` calls `self.ssl_mode = mode if mode`
(`vendor/mysql2/0.5.6/lib/mysql2/client.rb`), so an absent `:ssl_mode` leaves
libmysqlclient's own default. In Oracle's 8.x client library that default is
PREFERRED: TLS when the server offers it, plaintext otherwise. The library is not
vendored, so confirm this in the MySQL manual (`--ssl-mode`) or its source first;
MariaDB Connector/C has a different default.

`Client#connect` (`packages/mysql2/lib/client.ts`) sets `config.ssl` only when
ssl keys are given or `sslMode` is set, so an absent `sslMode` is always
plaintext. Against MySQL 8 over TCP, a `caching_sha2_password` login that the
server has not cached then fails in the npm driver
(`mysql2/lib/auth_plugins/server_public_key.js`) with the code
`PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED`. Its message names `ssl`, `serverPublicKey` and
`allowPublicKeyRetrieval`, which are npm options the gem does not have and
`connect` does not read (trails#12142). `sslMode: "preferred"` is the route today.

That error has no `errno` and its code is not in `CR_ERRNOS`, so
`raiseMysql2Error` rethrows it raw and `Mysql2Adapter.newClient` does not
translate it, where the gem raises a `Mysql2::Error`.

Found in review of trails#12142. The PostgreSQL counterpart is
`pg-sslmode-prefer-and-allow-try-tls`.

## Acceptance criteria

- The libmysqlclient default for an unset `ssl_mode` is confirmed from a cited
  source, and an absent `sslMode` connects the same way.
- With default options, a client logs in over TCP to a MySQL 8 server that offers
  TLS, as a `caching_sha2_password` user the server has not cached.
- A server without TLS still accepts a connection with default options.
- With `sslMode: "disabled"`, the same uncached login raises a `Mysql2::Error`
  with the error number libmysqlclient gives, and `Mysql2Adapter.newClient`
  translates it.
