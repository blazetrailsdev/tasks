---
title: "ruby-compat: set_default_paths honors SSL_CERT_FILE and SSL_CERT_DIR"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`OpenSSL::X509::Store#set_default_paths` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509store.c:413-419`) calls `X509_STORE_set_default_paths`, which honors the `SSL_CERT_FILE` and `SSL_CERT_DIR` environment variables in place of the built-in locations. In ruby-compat, `Store#setDefaultPaths` (`packages/ruby-compat/lib/openssl.ts`) only sets a flag, and TLS callers read the anchors from `_rootCertificates` in `packages/ruby-compat/lib/http-adapter.ts`: Node's default CAs plus `NODE_EXTRA_CA_CERTS`. A server signed by a CA named in `SSL_CERT_FILE` is accepted by Ruby and rejected here, for both `Net::HTTP` and the redis client.

`SSL_CERT_DIR` is looked up by subject hash, which `ruby-compat-ssl-context-ca-path` ports.

## Acceptance criteria

- [ ] With `SSL_CERT_FILE` set, a store with default paths trusts the certificates in that file, for `Net::HTTP` and the redis client.
- [ ] With `SSL_CERT_DIR` set, it trusts the certificates found there by subject hash.
- [ ] Tests cover both variables.
