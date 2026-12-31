---
title: "Port `cbor` 0.6.2.2: decoding"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - cbor
deps:
  - "cbor-package-setup-and-encoding"
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`CBOR.decode` and `Unpacker#read` and `#each` (`ext/cbor/{unpacker,unpacker_class}.c`), over bytes or a `StringIO`. webauthn decodes
data from the browser with this, so it must be strict in the same places as the gem.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] All 85 examples of `format_spec.rb` pass, with a permanent skip only for a case JS cannot express.
- [ ] Bytes after the first item raise `CBOR::MalformedFormatError` in `decode`, and are left unread by `Unpacker#each`.
- [ ] The "outrageous sizes" cases fail at once and do not reserve the claimed memory. Deep nesting raises `StackError`.
- [ ] Tags 32 and 35 stay `CBOR::Tagged` unless `reconstruct_from_tags` asks for them.
- [ ] Map keys keep their type: `1` and `"1"` differ, and `"__proto__"` is a plain key.
