---
title: "I18n: a translation whose text starts with a colon is not a link"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: values
packages: ["i18n", "trails-i18n", "activemodel", "actionview"]
deps: ["psych-tells-a-symbol-from-colon-text"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12000
claim: "2026-12-28T16:06:45Z"
assignee: "i18n-translation-values-tell-a-link-from-text"
blocked-by: null
closed-reason: null
---

## Context

In the gem a Symbol translation value is a link to another key. trails tests the colon
(`packages/i18n/lib/backend/simple.ts:109`, `base.ts:404`, `flatten.ts:110`, `fallbacks.ts:111`), so a translation
whose text is `":)"` is looked up as the key `)`. `KeyValue#storeTranslations` (`key-value.ts:106`)
skips such a value. This part is read from the source, not run.

A caller's `default: ":other.key"` is a code-only position and keeps the colon. The value stored in a
backend is data. `date.order` in the locale files is a list of Symbols, so `trails-i18n` holds some too.

Interpolated values are a separate story, `i18n-interpolation-keeps-a-leading-colon-in-data` (RFC 0316).

## Acceptance criteria

- [ ] A stored translation `":)"` is returned as text, in the Simple, KeyValue, Flatten and Fallbacks backends.
- [ ] A stored `Symbol.for("other.key")` is followed as a link, including one loaded from a YAML file.
- [ ] `default: ":key"` in a caller's options works as today.
- [ ] `date.order` and the other Symbol values in `trails-i18n` use the new spelling, and their readers accept it.
- [ ] The PR states how `resolve` tells a caller's default from a stored value.
