---
title: "ruby-compat: X509::Name keeps multi-valued RDNs"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: edge with no caller"
---

## Context

`_derToName` (`packages/ruby-compat/lib/openssl.ts`, trails#11222) flattens a multi-valued RDN into
separate entries, so `Name#toString` renders `/A=1/B=2` where OpenSSL's `X509_NAME_oneline`
(`vendor/ruby/v3.3.11/ext/openssl/ossl_x509name.c:249-260`) renders `/A=1+B=2`, and re-encoding
via `_toDer` splits the RDN into two SETs.

## Acceptance criteria

- `Name` keeps RDN grouping (`set` index per entry, as `X509_NAME_ENTRY_set` does);
  `toString` joins same-set entries with `+`, and `_toDer` emits one SET per RDN.
