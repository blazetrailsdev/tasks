---
title: "blank? of a binary String matches ASCII whitespace only"
status: draft
updated: 2026-12-23
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`isBlank` answers a binary String (`Uint8Array`) in two places, and both differ from Ruby:

- `packages/activesupport/lib/core-ext/object/blank.ts:121` decodes the bytes as UTF-8, then matches: `"\xC2\xA0".b` and `"\xE3\x80\x80".b` answer true.
- `String.isBlank` in the same file maps each byte to a code point, then matches `/^\s*$/`: `"\xA0".b` answers true.

Rails (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/blank.rb`, `String#blank?`) is `empty? || BLANK_RE.match?(self)` over `/\A[[:space:]]*\z/`. On an ASCII-8BIT String `[[:space:]]` matches ASCII whitespace only. Checked on Ruby: `"\xC2\xA0".b`, `"\xA0".b`, `"\x85".b` and `"\xE3\x80\x80".b` are all not blank, and `" \n".b` is.

Both arms also convert the whole payload before testing: `isBlank` of 20 KB of bytes takes about 350 µs. Found while working on trails#11752.

Converged shape: the binary arm of `isBlank` calls `String.isBlank(value)`, and `String.isBlank` reads a `Uint8Array`'s own bytes, true only when every one is ASCII whitespace (0x09-0x0D, 0x20), stopping at the first that is not.

## Acceptance criteria

- [ ] `isBlank` and `String.isBlank` answer as Ruby does for the five byte strings above, checked against real Ruby
- [ ] There is one binary arm, and it does not decode or copy the payload
- [ ] The String arm is unchanged
