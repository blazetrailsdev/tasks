---
title: "Marshal: a string that starts with a colon dumps as a String"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: serializers
packages: ["ruby-compat"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12000
claim: "2026-12-28T16:05:25Z"
assignee: "marshal-tells-a-symbol-from-colon-text"
blocked-by: null
closed-reason: null
---

## Context

`wObject` (`packages/ruby-compat/lib/marshal.ts:588`) writes `TYPE_SYMBOL` for any string
`isSymbol` answers. MRI tests the type (`vendor/ruby/v3.3.11/marshal.c:881`). `Marshal.dump(":)")`
round-trips in trails, but as a Symbol, so a cached or signed string changes type.

`wSymbol` also writes instance variable and class names, passed as `":name"` from inside this file.
That is internal and may keep its form.

## Acceptance criteria

- [ ] A string always dumps as a String, whatever its first character.
- [ ] `Symbol.for("a")` dumps as `TYPE_SYMBOL`, a repeat as `TYPE_SYMLINK`, and both load as the same JS symbol.
- [ ] A payload written before this change that holds a Symbol still loads. The PR body says what a reader now gets.
- [ ] Byte equality with MRI for a plain object stays out of scope, as ruled earlier.
- [ ] Every `lib` caller that dumps a colon-spelled Symbol is found and passes a JS symbol. The PR body lists them, and says what an app that does the same must change.
