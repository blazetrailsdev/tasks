---
title: "addressable-valid-encoding-stand-ins-converge"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps:
  - addressable-uri-invalid-utf8-bytes
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Addressable::URI#port=` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1550`) raises "Invalid encoding in port" when `!new_port.valid_encoding?`. `#normalized_host` (`uri.rb:1229`) branches on `unencoded.valid_encoding?`. trails stands in for both: `port=` checks `newPort.includes("\uFFFD")` after the lossy `unencodeComponent` (`packages/addressable/lib/uri.ts`, `set port`), and `normalizedHost` runs `decodeURIComponent` on the host. Both exist only because `URI.unencode` decodes through `TextDecoder` and loses invalid bytes, which is what `addressable-uri-invalid-utf8-bytes` fixes.

## Acceptance criteria

- After `addressable-uri-invalid-utf8-bytes` lands, both call sites check `valid_encoding?` on the unencoded value, through ruby-compat `isValidEncoding`, with no `\uFFFD` or `decodeURIComponent` stand-in left.
- A literal U+FFFD in a port is no longer rejected as an invalid encoding, matching Ruby.
