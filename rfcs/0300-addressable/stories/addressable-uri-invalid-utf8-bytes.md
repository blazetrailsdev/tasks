---
title: "addressable-uri-invalid-utf8-bytes"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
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

`Addressable::URI.unencode` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:551`) returns a String whose bytes may not be valid UTF-8; `normalize_component` (`uri.rb:637`) then falls back to `encode_component` on those raw bytes, and `normalized_host` (`uri.rb:1229`) branches on `unencoded.valid_encoding?`. trails' `URI.unencode` (`packages/addressable/lib/uri.ts`, `static unencode`) decodes through `TextDecoder`, so an invalid byte becomes U+FFFD and `%E8` normalizes to `%EF%BF%BD`.

Still unported in `packages/addressable/parity.config.ts` because of it: "should be considered to be in normal form" under `when parsed from 'http://example.com/%E8'`, `…/?%F6'`, `…/#%F6'`, and the describe "when parsed with a host whose pct-encoded bytes aren't valid UTF-8".

## Acceptance criteria

- `normalizeComponent` / `normalizedHost` keep bytes that are not valid UTF-8 pct-encoded, as Ruby does, with `valid_encoding?` ported at its call site.
- The examples above are ported and removed from `parity.config.ts`.
