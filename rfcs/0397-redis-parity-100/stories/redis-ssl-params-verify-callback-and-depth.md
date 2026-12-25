---
title: "redis: ssl_params applies verify_callback, verify_depth and the store's verify settings"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: [port-redis-client-and-rebase-redis-on-it]
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:28Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

redis-client hands its whole `SSLContext` to the socket (gem 0.24.0 `lib/redis_client/ruby_connection.rb:30-36,135`), so `ssl_params` may carry any verify setting. MRI applies them in `ossl_sslctx_setup`: `ossl_ssl_verify_callback` (`vendor/ruby/v3.3.11/ext/openssl/ossl_ssl.c:323,896`) and `SSL_CTX_set_verify_depth` (`:903-904`). The store's `flags`, `purpose` and `time` apply through the `X509_STORE`.

`node:tls` has no option for any of these. `Config#sslContext` in `packages/redis/lib/client.ts` therefore raises `NotImplementedError` for `verifyCallback`, `verifyDepth` and a store with `flags`, `purpose` or `time` (trails#11687). Raising is safe, but Ruby connects.

`StoreContext` in `packages/ruby-compat/lib/openssl.ts` already verifies a chain against a store and honors `flags`, `purpose` and `time`. `tls.connect` with `rejectUnauthorized: false`, then `getPeerCertificate(true)` before the first command is written, gives it the peer chain. `ssl-context-setup-applies-cert-key-ciphers-verify-hostname` (the redis-client gem port RFC) covers the rest of `_setup` for `Net::HTTP`.

## Acceptance criteria

- [ ] `verifyDepth`, `verifyCallback` and a store's `flags` / `purpose` / `time` decide the handshake as in MRI, and the `NotImplementedError` for them is gone.
- [ ] No Redis command, `HELLO` / `AUTH` included, is written before the chain is accepted.
- [ ] Tests cover a rejecting callback, an accepting callback on an untrusted chain, a depth that is too small, and a store `time` outside the certificate's validity.
