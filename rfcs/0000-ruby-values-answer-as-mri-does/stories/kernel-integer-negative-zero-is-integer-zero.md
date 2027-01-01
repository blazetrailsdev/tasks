---
title: 'Kernel#Integer("-0") answers 0, not a negative zero'
status: draft
updated: 2026-12-30
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: numbers
packages: ["ruby-compat"]
deps: ["kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings"]
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbStrConvertToInum` (`packages/ruby-compat/lib/kernel-integer.ts:223`) multiplies the parsed digits by `-1`, so `kernelInteger("-0")` answers JS `-0`. By contract a primitive `-0` is an Integer in ruby-compat, and only the boxed `new Number(-0)` is the Float `-0.0` (`packages/ruby-compat/lib/object.ts:69-73`). `toS` breaks that contract and prints a primitive `-0` as `-0.0`; `to-s-of-primitive-negative-zero-is-integer-zero` fixes that. This story stops `kernelInteger` from making the `-0`. MRI's `rb_int_parse_cstr` (`vendor/ruby/v3.3.11/bignum.c:4074`) answers the Integer `0`.

It shows through `Complex()`: `str2num` (`vendor/ruby/v3.3.11/complex.c:2085`) is `rb_cstr_to_inum(s, 10, 0)`, ported in `stringToCStrict` (`packages/ruby-compat/lib/complex.ts`). `Complex("-0")` and `Complex("-00")` are `(0+0i)` in ruby 3.3.11 and `(-0.0+0i)` here. `"-0+1i"` and `"-0@1"` have the same fault.

Found in the review of trails#12064.

## Acceptance criteria

- `kernelInteger("-0")`, `("-00")` and `("-0x0", 16)` answer `0`, not `-0` (`Object.is`), fixed in `rbStrConvertToInum` and not in its callers.
- `Complex("-0")`, `Complex("-00")`, `Complex("-0+1i")` and `Complex("-0@1")` equal ruby 3.3.11's, with Integer parts where Ruby has them.
- The `kernelInteger` cases fail before the change. The `Complex` cases may pass already if the `toS` story landed first.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Trails answers `-0`. This story edits the same function as `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings`, so it comes after it.
