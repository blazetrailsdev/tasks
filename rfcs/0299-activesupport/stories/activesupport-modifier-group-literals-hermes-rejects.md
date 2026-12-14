---
title: "activesupport-modifier-group-literals-hermes-rejects"
status: draft
updated: 2026-12-14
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

`rbRegToS` / `rbRegSUnion` (`packages/ruby-compat/lib/regexp.ts`) now write a regexp's options into its source on an engine without regexp modifiers. Two activesupport files spell a modifier group by hand, so they still fail to compile on Hermes:

- `packages/activesupport/lib/inflector/inflections.ts`, `irregular`: eight `new RegExp(`${s0.toUpperCase()}(?i:${sRest})$`)` calls, from `vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/inflections.rb` `irregular`.
- `packages/activesupport/lib/parameter-filter.ts`, the pattern compiler: `(?i:...)` around an ignore-case filter's source and around an escaped String filter.

`examples/react-native-notes/lib/regexp-modifiers.ts` and `packages/browser-runtime/lib/regexp-modifiers.ts` patch the global `RegExp` to lower these.

## Acceptance criteria

- Both files build their groups through ruby-compat's `rbRegToS` (or a pattern it produced), with no literal `(?i:` left in `packages/*/lib`.
- A test pins the patterns on an engine without modifier support against the modifier form.
- The react-native-notes workaround is deleted if nothing else needs it, and README row 17 with it.
