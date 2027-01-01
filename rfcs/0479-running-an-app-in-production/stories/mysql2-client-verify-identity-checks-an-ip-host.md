---
title: "mysql2-client-verify-identity-checks-an-ip-host"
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

With `sslMode: "verify_identity"` or `sslverify: true`, `Client#connect`
(`packages/mysql2/lib/client.ts`) sets `ssl.verifyIdentity`, and the npm driver
checks the server's name. When `host` is an IP address, `startTLS`
(`mysql2/lib/base/connection.js:440-470`, npm mysql2 3.27.0) passes no
`servername` and no `host` to `Tls.connect`, so Node checks the certificate
against `localhost`.

Seen on MariaDB 11 in trails#12142, connecting to `127.0.0.1`: "Host: localhost.
is not in the cert's altnames: DNS:other.example". So a certificate that names the
IP address is rejected, and one from a trusted CA that names `localhost` is
accepted for any IP host.

The driver does not read `ssl.checkServerIdentity`, so this needs another route:
an npm release that passes the host, or the `stream` option. The gem passes the
check to libmysqlclient (`vendor/mysql2/0.5.6/ext/mysql2/client.c:135-157`).

## Acceptance criteria

- With `verify_identity` and an IP `host`, a certificate naming that IP address
  connects.
- With `verify_identity` and an IP `host`, a certificate naming only `localhost`
  is rejected.
