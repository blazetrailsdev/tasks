---
title: "ruby-compat: Net::HTTP and Net::SMTP apply SSLContext verify_depth and verify_callback"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: null
packages: ["ruby-compat", "net-smtp"]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

MRI applies `verify_callback` and `verify_depth` to every TLS connection an `SSLContext` makes
(`vendor/ruby/v3.3.11/ext/openssl/ossl_ssl.c:896`, `:903-904`).

In trails, `SSLContext#_setup` (`packages/ruby-compat/lib/openssl.ts`) returns `verifyDepth` since
trails#11758, but the node adapter's `startSsl` (`packages/ruby-compat/lib/http-adapter.ts`) and
net-smtp's `_startSsl` (`packages/net-smtp/lib/smtp.ts`) do not read it, because `tls.connect` has no
option for it. `verifyCallback` is declared on the context and read by neither. Both settings are
ignored silently, so a connection Ruby refuses can succeed here.

`redis-ssl-params-verify-callback-and-depth` covers the same settings for redis, which raises
`NotImplementedError` today, and describes a way to apply them: `StoreContext` over
`getPeerCertificate(true)` before the first byte is written.

## Acceptance criteria

- `verifyDepth` and `verifyCallback` decide a `Net::HTTP` and a `Net::SMTP` handshake as in MRI.
- No request bytes are written before the chain is accepted.
- Loopback tests cover a rejecting callback, an accepting callback on an untrusted chain, and a depth that is too small.
- The verification is shared with the redis story, not written twice.
