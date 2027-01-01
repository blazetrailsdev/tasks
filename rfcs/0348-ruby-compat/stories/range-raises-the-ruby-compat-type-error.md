---
title: "range-raises-the-ruby-compat-type-error"
status: draft
updated: 2027-01-01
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

`range.c` raises `rb_eTypeError`, whose port is the ruby-compat `TypeError`
(`packages/ruby-compat/lib/type-error.ts`, a `StandardError`).
`packages/ruby-compat/lib/range.ts` raises the native JS `TypeError` instead, so a
rescue of the ruby-compat class, or of `StandardError`, misses these:

| `range.ts`             | message                                                  | `vendor/ruby/v3.3.11/range.c` |
| ---------------------- | -------------------------------------------------------- | ----------------------------- |
| `:225`                 | `cannot exclude non Integer end value`                   | `:1582`                       |
| `:229`                 | `cannot exclude end value with non Integer begin value`  | `:1586`                       |
| `:302`                 | `cannot determine inclusion in beginless/endless ranges` | `:1953`                       |
| `:370`, `:375`, `:583` | `can't iterate from ...`                                 | `:532`, `:1014`, `:1137`      |
| `:686`                 | `not a dumped range object`                              | `:2195`                       |

The rescue at `range.ts:511` is `rb_rescue2(r_call_max, ..., rb_eTypeError)`
(`range.c:2161`). It tests the native class, so it must change with the raises at
`:225` and `:229`, or `Range#cover?` lets `max`'s error escape.

The file imports the ruby-compat class as `RbTypeError`, for the two raises in
`Range#equals`, because an import named `TypeError` changes every raise above.

`packages/activesupport/test/core-ext/range-ext.test.ts:336,344,388` and
`range-ext.trails.test.ts:17` assert the native class; Rails asserts Ruby's
`TypeError`, which is the ruby-compat class.

Found in review of trails#12168.

## Acceptance criteria

- Every raise above is the ruby-compat `TypeError`, imported under that name, and
  the rescue at `:511` tests the same class.
- Callers that test the native class for these errors are converged, and the four
  assertions above import the ruby-compat class. Test names are unchanged.
- A test covers `Range#cover?` on a Range whose `max` raises, and passes.
