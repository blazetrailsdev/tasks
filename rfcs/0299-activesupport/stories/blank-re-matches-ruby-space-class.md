---
title: "blank-re-matches-ruby-space-class"
status: draft
updated: 2026-12-29
rfc: "0299-activesupport"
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

`BLANK_RE` in `packages/activesupport/lib/core-ext/object/blank.ts:12` is `/^\s*$/`. Rails' is `/\A[[:space:]]*\z/` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/blank.rb:136`). JS `\s` and Ruby's Unicode `[[:space:]]` differ in two characters. Checked by testing every BMP character on both sides:

- U+0085 (NEL) is blank in Ruby and not in trails.
- U+FEFF is not blank in Ruby and is in trails.

`/^\p{White_Space}*$/u` matches exactly Ruby's set. The binary (`Uint8Array`) arm is a separate story, `blank-binary-string-matches-ascii-space-only`.

## Acceptance criteria

- [ ] `isBlank("\u0085")` is `true` and `isBlank("\ufeff")` is `false`, and every other BMP character answers as it does now
- [ ] A trails test covers both and fails on the current code
