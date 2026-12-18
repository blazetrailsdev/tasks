---
title: "ruby-compat: X509 StoreContext enforces nameConstraints instead of failing closed"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: fails closed; feature"
---

## Context

trails#11222's `StoreContext#_checkChainExtensions` (`packages/ruby-compat/lib/openssl.ts`) fails
closed on any CA carrying `nameConstraints`, with `V_ERR_UNSUPPORTED_CONSTRAINT_TYPE` (51).
MRI delegates to OpenSSL's `X509_verify_cert` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509store.c:619-636`),
which enforces permitted/excluded subtrees (`check_name_constraints`) and answers
`V_ERR_PERMITTED_VIOLATION` (47) / `V_ERR_EXCLUDED_VIOLATION` (48).

## Acceptance criteria

- DNS, email, IP and directoryName subtrees are matched against the subject and SAN of each
  certificate below the constrained CA, with OpenSSL's error codes and strings.
- A leaf inside the permitted subtree verifies `true`; one outside fails with 47.
