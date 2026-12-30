---
title: "Regexp.new refuses a pattern Onigmo refuses and JS accepts"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbRegInitStr` (`packages/ruby-compat/lib/regexp.ts:396`, `Regexp.new(string)`,
`vendor/ruby/v3.3.11/re.c:3360`) raises `RegexpError` only when `new RegExp`
throws a `SyntaxError`. A pattern JS accepts and Onigmo refuses is compiled, and
matches something Ruby never would.

Ruby 3.3.11's error for each, where trails returns a RegExp:

| Pattern     | Ruby                                           | Raised in `vendor/ruby/v3.3.11/`    |
| ----------- | ---------------------------------------------- | ----------------------------------- |
| `[]`        | `empty char-class: /[]/`                       | `regparse.c:4723`                   |
| `(?<=a+)b`  | `invalid pattern in look-behind: /(?<=a+)b/`   | `regcomp.c:4184`                    |
| `\k<x>`     | `undefined name <x> reference: /\k<x>/`        | `regparse.c:1029`, `regcomp.c:3240` |
| `a{100001}` | `too big number for repeat range: /a{100001}/` | `regparse.c:2486-2507`              |
| `\x`        | `invalid hex escape: /\x/`                     | `re.c:2633`                         |

The message texts are in `regerror.c:74-154`; `_onigErrorCodeToStr` in
`regexp.ts` already maps some of them for patterns JS refuses too. For a pattern
with two faults, its reason can also be the other fault, because it does not
scan in Onigmo's order.

The MessagePack parity rig hides these under `ONIGMO_ONLY`
(`packages/msgpack/parity/boundaries.ts:31`), which has rows for `[]` and `\x`.
The reverse case, a construct only Onigmo has, is a JS limit and is not part of
this story.

## Acceptance criteria

- [ ] `rbRegInitStr` raises `RegexpError` with Ruby's message for every pattern
      in the table, checked in the order Onigmo parses.
- [ ] A pattern with two faults reports the one Ruby reports.
- [ ] The `ONIGMO_ONLY` rows that only covered these patterns are removed or
      narrowed.
- [ ] Tests in a `*.trails.test.ts` fail on the current code.
