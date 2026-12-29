---
title: "toXml: text that starts with a colon is a string node"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: values
packages: ["activesupport"]
deps: ["ruby-compat-core-answers-a-js-symbol", "builder-colon-text-is-a-string"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12000
claim: "2026-12-28T16:06:33Z"
assignee: "to-xml-types-only-a-real-symbol"
blocked-by: null
closed-reason: null
---

## Context

`inferTypeName` (`packages/activesupport/lib/xml-mini.ts:218`) types a `:`-prefixed string as `symbol`, and the
formatter (`:55`) drops the colon. `toXml({ note: ":hi" })` writes `<note type="symbol">hi</note>`. Rails
keys the type on the class name (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/xml_mini.rb:40`).
`PARSING.symbol` (`:87-90`) answers the colon form when it reads `type="symbol"`.

## Acceptance criteria

- [ ] Text that starts with a colon has no `type` attribute and keeps the colon.
- [ ] `Symbol.for("hi")` writes `type="symbol"`, and `type="symbol"` parses to the same JS symbol.
- [ ] `hash-ext.test.ts` and `xml-mini.test.ts` spell Rails' Symbols as JS symbols, with names unchanged.
