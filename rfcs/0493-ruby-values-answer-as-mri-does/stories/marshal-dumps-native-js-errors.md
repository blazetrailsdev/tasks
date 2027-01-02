---
title: "Marshal.dump round-trips a native JS Error, TypeError and RangeError"
status: ready
updated: 2027-01-01
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["activesupport", "ruby-compat", "trailties"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Marshal.dump(new TypeError("x"))` on a native JS error raises
`TypeError: no _dump_data is defined for class TypeError`. `tObjectP` in
`packages/ruby-compat/lib/marshal.ts` admits ruby-compat's `Exception` (trails#10942) but not a native
`Error`, `TypeError` or `RangeError`. Trails code raises native `TypeError` and `RangeError` where Ruby
raises its own classes of those names, and MRI dumps those as a `T_OBJECT` with the hidden ivars `mesg`
and `bt` (`vendor/ruby/v3.3.11/marshal.c`, `w_objivar`; `vendor/ruby/v3.3.11/error.c`,
`exc_initialize`).

One caller works around it. trails#11713 ported Minitest's `sanitize_exception` (minitest
`lib/minitest/test.rb`, `Marshal.dump e` with a bare `rescue` that neuters). `Test#sanitizeException`
(`packages/activesupport/lib/testing/assertions.ts`) returns every error that is not a ruby-compat
`Exception` unchanged, because otherwise each native error would be neutered.

## Acceptance criteria

- [ ] `Marshal.dump` / `Marshal.load` round-trip a native `Error`, `TypeError` and `RangeError`, with
      class, message and backtrace, on the same arm as a ruby-compat `Exception`.
- [ ] The `!(e instanceof Exception)` arm of `Test#sanitizeException` is removed.
- [ ] "run in parallel with unmarshalable exception" and "run in parallel with unknown object"
      (`packages/trailties/test/application/test-runner.test.ts`) still pass.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`Marshal.dump(new TypeError("x"))` raises "no \_dump_data is defined for class TypeError".
