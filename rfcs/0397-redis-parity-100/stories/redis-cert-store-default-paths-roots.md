---
title: "redis-cert-store-default-paths-roots"
status: in-progress
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11687
claim: "2026-12-21T22:17:12Z"
assignee: "redis-cert-store-default-paths-roots"
blocked-by: null
closed-reason: null
---

## Context

`packages/redis/lib/client.ts` `Config#tlsOptions` reads `SSLContext#_setup()` (`packages/ruby-compat/lib/openssl.ts`), which returns `ca` and a separate `defaultPaths` flag. When `sslParams.certStore` has both `setDefaultPaths()` and added certificates, the client passes only `ca`, and Node then drops its root store. Ruby trusts both (redis-client `lib/redis_client/ruby_connection.rb` `ssl_context`, `context.set_params(cert_store:)`). `packages/ruby-compat/lib/http-adapter.ts` `startSsl` handles the same flag with `tls.rootCertificates`, but that value is not reachable from the redis package without a `node:tls` import.

## Acceptance criteria

- [ ] A `certStore` with default paths and an extra certificate trusts the system roots and the extra certificate.
- [ ] The redis package gets the root certificates without a new `node:*` import, through ruby-compat.
