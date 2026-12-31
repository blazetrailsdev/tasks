---
title: "Port `cbor` 0.6.2.2: `Buffer`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - cbor
deps:
  - "cbor-package-setup-and-encoding"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12099
claim: "2026-12-31T01:16:06Z"
assignee: "cbor-buffer"
blocked-by: null
---

## Context

`ext/cbor/buffer_class.c`. `packages/msgpack/lib/buffer.ts` (721 lines) is a port of the code it was forked from. webauthn does not
use it, so it does not hold up the rest.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] The 27 examples of `buffer_spec.rb` pass.
- [ ] Any difference from `MessagePack::Buffer` in the C code is ported, and the PR body lists them.
