---
title: "Port `cbor` 0.6.2.2: IO and streaming"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - cbor
deps:
  - "cbor-buffer"
  - "cbor-decoding"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12099
claim: "2026-12-31T01:16:11Z"
assignee: "cbor-buffer-io-and-streaming"
blocked-by: null
---

## Context

`Buffer` over an IO, and the streaming half of `Packer` and `Unpacker`: `feed`, `feed_each`, `reset`, `skip`, headers and `flush`.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] The 18, 26, 12 and 2 examples of `buffer_io_spec.rb`, `unpacker_spec.rb`, `packer_spec.rb` and `cases_spec.rb` pass, with a permanent skip for "gc mark" only if it has no JS meaning.
