---
title: "X509::Name#to_s escapes separators, and names every OID OpenSSL names"
status: draft
updated: 2026-12-31
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found reviewing trails#12118, against ruby 3.3.11 on OpenSSL 3.6.2. `Name#toString` (`packages/ruby-compat/lib/openssl.ts`) ports `ossl_x509name_to_s_old` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509name.c:249-259`), which returns `X509_NAME_oneline`. Two things in its output differ:

- OpenSSL escapes the separators inside a value. The single entry `CN` = `a/O=b` prints as `/CN=a\/O=b` in Ruby and as `/CN=a/O=b` here, the same as two separate entries. `+` has the same problem.
- `_shortName` reads the `OIDS` table, which lacks some of OpenSSL's names. `1.2` is `member-body` in Ruby and `1.2` here. `1.3`, `2.5`, `2.23`, `id-ecPublicKey` and `jurisdictionC` are missing too. `Name#toA` (`ossl_x509name.c:345-382`) shows the same difference.

The escaping comes from the OpenSSL library, so an older version may not do it. `_shortName` already branches on `opensslVersion` for a case like that.

## Acceptance criteria

- [ ] `toString` escapes `/` and `+` in a value as `X509_NAME_oneline` does, for the OpenSSL versions that do. Record which versions those are.
- [ ] `toA` and `toString` give Ruby's short name for the six OIDs above.
- [ ] Tests compare with strings taken from Ruby, and fail on the current code.
