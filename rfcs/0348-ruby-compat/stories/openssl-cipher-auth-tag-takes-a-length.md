---
title: "OpenSSL Cipher#auth_tag takes a tag length"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "rack-session", "activesupport"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: callers pass the default 16"
---

## Context

`Cipher#auth_tag(tag_len = 16)` (`vendor/ruby/v3.3.11/ext/openssl/ossl_cipher.c:612`, `ossl_cipher_get_auth_tag`) takes an optional length, falls back to the one `#auth_tag_len=` set (`ossl_cipher_set_auth_tag_len`), then to 16, and answers a tag of that length.

ruby-compat's `Cipher` (`packages/ruby-compat/lib/openssl.ts`, `get authTag` / `set authTag`) is an accessor, so it can take no length, and `auth_tag_len=` is not ported. Two ported callers pass a length that the port drops:

- `vendor/rails/v8.1.4.1/activesupport/lib/active_support/message_encryptor.rb:290`: `cipher.auth_tag(AUTH_TAG_LENGTH)`
- `vendor/rack-session/v2.1.2/lib/rack/session/encryptor.rb:342`: `cipher.auth_tag(16)` (`packages/rack-session/lib/encryptor.ts`, `authTagFrom`)

Both pass 16, the adapter's default, so the output is right today. Any other length is silently ignored. For a cipher without AEAD, MRI raises `CipherError` "authentication tag not supported by this cipher"; the getter raises a plain `Error` when the adapter has no `getAuthTag`.

Surfaced by trails#11402.

## Acceptance criteria

- [ ] `authTag(tagLen = null)` is a method that answers `tagLen` bytes, then the `auth_tag_len=` length, then 16. A TS method and setter cannot share a name, so the `auth_tag=` writer takes the spelling `docs/ruby-ts-conventions.md` gives a writer that cannot be an accessor.
- [ ] `auth_tag_len=` is ported, and a cipher without AEAD raises `CipherError` with MRI's messages from all three methods.
- [ ] `authTagFrom` passes 16 and the message encryptor passes `AUTH_TAG_LENGTH`.
- [ ] Every other reader and writer of `authTag` is converted, and a test covers a length other than 16 against a value Ruby produced.
