---
title: "deprecated-constant-getter-warns-twice-through-const-get"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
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

A deprecated constant that must warn on a plain property read is a getter that calls `rbConstWarnIfDeprecated`:
`packages/mini-magick/lib/tool.ts:272-276` (`Tool[Name]`) and `ENCODINGS` in `packages/nokogiri/lib/xml/sax/parser.ts`
(trails#11823). `rbConstGet` (`packages/ruby-compat/lib/variable.ts`) also calls `rbConstWarnIfDeprecated` before it reads
the property, so `constGet(Parser, "ENCODINGS")` writes the warning twice.

MRI warns once on either read: `rb_const_warn_if_deprecated` (`vendor/ruby/v3.3.11/variable.c:3104-3117`) runs once per
lookup, for `N::E` and for `N.const_get(:E)`.

## Acceptance criteria

- `constGet` / `rbConstGet` of a constant flagged by `rbModDeprecateConstant` warns exactly once, whether it is held as a
  data property or as a warning getter, and a plain property read of `SAX.Parser.ENCODINGS` and of a deprecated
  `MiniMagick::Tool` constant still warns once.
- A `ruby-compat` trails test covers both reads and fails on the current code.
