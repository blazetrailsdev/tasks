---
title: "ruby-compat: set_default_paths honors SSL_CERT_FILE and SSL_CERT_DIR"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["ruby-compat", "redis"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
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

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: neither variable appears in any package's `lib/`.

`SSLContext#_setup()` now reads a `caPath` directory, keeping only names of the form `<8 hex digits>.<n>` (`packages/ruby-compat/lib/openssl.ts:695-701`). `SSL_CERT_DIR` can use the same reader, so this story does not wait for `ruby-compat-ssl-context-ca-path`. What that story has left is the check that the name is the certificate's own subject hash.
