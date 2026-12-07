---
title: "ruby-compat-comparable-is-an-includable-module"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11212
claim: "2026-12-07T01:03:43Z"
assignee: "ruby-compat-comparable-is-an-includable-module"
blocked-by: null
closed-reason: null
---

## Context

Ruby's core `Comparable` (`vendor/ruby/v3.3.11/compar.c:313-330`, `Init_Comparable`)
is a module a class mixes in with `include Comparable`. ruby-compat exports its
members as free functions (`lessThan`, `lessThanOrEqual`, `greaterThan`,
`greaterThanOrEqual`, `equals`, `isBetween` in
`packages/ruby-compat/lib/comparable.ts`). `rb_mComparable` in
`packages/ruby-compat/lib/include.ts` is an empty object, so there is nothing
for `include()` to take. Every port of `include ::Comparable` therefore assigns
per-instance fields instead (`lessThan = lessThan; …`):

- `packages/useragent/lib/version.ts` (`UserAgent::Version`,
  `vendor/useragent/v0.16.11/lib/user_agent/version.rb:3`)
- `packages/date/lib/date.ts:4245`
- `packages/activesupport/lib/time-with-zone.ts:659`
- `packages/rake/lib/early-time.ts:24`, `packages/rake/lib/late-time.ts:24`

Each instance carries five own closures, `clamp` is missing everywhere, and
`parity:api:extra` scores the members as novel on the including file. trails#11195's
review flagged the useragent instance.

## Acceptance criteria

- [ ] ruby-compat exports `Comparable` as a plain-object module (root CLAUDE.md §
      "A Ruby module is a JS object or a JS class"), with `<`, `<=`, `==`, `>`,
      `>=`, `between?` and `clamp` at their ruby-compat spellings. It is seated
      as `rb_mComparable`.
- [ ] Each site above is `include(Klass, Comparable)` with `Included<typeof Comparable>`
      on the type side, and no per-instance field remains.
- [ ] `parity:api:extra` no longer scores those members as novel on the including files.
