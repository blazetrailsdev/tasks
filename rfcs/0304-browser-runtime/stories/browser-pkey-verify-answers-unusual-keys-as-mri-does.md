---
title: "In a tab, PKey#verify answers X25519 and non-canonical Ed25519 keys as MRI does"
status: draft
updated: 2027-01-01
rfc: "0304-browser-runtime"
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

Found in review of trails#12158, which gave the browser's crypto adapter an Ed25519 `verify`. `OpenSSL::PKey::PKey#verify` still
differs from MRI in a tab for two kinds of key:

- **A key type that cannot sign (X25519).** MRI raises `PKeyError` from `EVP_DigestVerifyInit`
  (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey.c:1194-1249`). In a tab, `packages/browser-runtime/lib/crypto.ts` (`verify`) throws
  `NotImplementedError` for every key but Ed25519, and `packages/ruby-compat/lib/openssl-pkey.ts` (`PKey#verify`) rethrows it.
  That is right for Ed448, which MRI can verify, and wrong for X25519, which it cannot.
- **An Ed25519 public key in a non-canonical encoding.** MRI 3.3.11 on OpenSSL 3.6.2 accepts the identity encoded as `p + 1`, and the
  identity with its sign bit set (200 of 200 messages with `R` = identity, `S = 0`). `decodePoint` in
  `packages/browser-runtime/lib/ed25519.ts` refuses both, as RFC 8032 § 5.1.3 asks. Node 26.13 also refuses them.
  `packages/website/playground/test/webauthn.trails.test.ts` pins the refusal.

webauthn reaches neither with an ordinary key: it registers no X25519 curve, and only a deliberately weak key has such an encoding.

## Acceptance criteria

- [ ] In a tab, `PKey#verify` raises `PKeyError` for an X25519 key and `NotImplementedError` for an Ed448 one, each with a test.
- [ ] `verifyEd25519` decodes a public key as MRI's OpenSSL does, and the pinned test expects MRI's answers for both encodings.
