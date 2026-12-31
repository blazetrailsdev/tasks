---
title: "Port `cbor` 0.6.2.2: package setup and encoding"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - cbor
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12099
claim: "2026-12-31T01:15:57Z"
assignee: "cbor-package-setup-and-encoding"
blocked-by: null
---

## Context

`cbor` (Apache-2.0) is a C extension forked from msgpack-ruby, so `packages/msgpack` is the model for its layout. The repository
has no tags; version 0.6.2.2 is commit `ccb09ff`. This story ports `CBOR.encode`, `Simple`, `Tagged`, and `to_cbor` on
the core classes (`ext/cbor/{packer_class,core_ext}.c`).

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] The full SHA is pinned, with `NOTICE`, `namespaces.ts`, `parity.config.ts` and CI enrolment, and `pnpm guards` passes.
- [ ] The package has no npm runtime dependency.
- [ ] The encoding cases of `format_spec.rb` pass: integers of every size, bignums, floats in their shortest form, strings, arrays and maps.
- [ ] Bytes and text encode as different CBOR types. Ruby tells them apart by encoding; here a `Uint8Array` is bytes and a string is text.
