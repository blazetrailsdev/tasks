---
title: "A String subclass utc_offset raises in Time.at and getlocal"
status: draft
updated: 2026-12-30
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date", "activesupport"]
deps: []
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

`utcOffsetArgument` (`packages/date/lib/time.ts:77`) takes its String arm for a `string` or a `Uint8Array` only. Any other object, a String subclass included, goes to `numExact` and raises "can't convert ActiveSupport::SafeBuffer into an exact number".

MRI's `utc_offset_arg` (`vendor/ruby/v3.3.11/time.c:2198`) starts with `rb_check_string_type(arg)`, so a String subclass, and any object with `to_str`, is a String offset. In ruby 3.3.11, `Time.at(0, in: Class.new(String).new("+01:00"))` is `1970-01-01 01:00:00 +0100`, and `getlocal` takes a subclass of `"UTC"` the same way.

Converged shape: call `rbCheckStringType` (`packages/ruby-compat/lib/string/support.ts`) first, take the String arm when it answers non-null, and `numExact` otherwise.

Found in the review of trails#12064. The fault predates that PR.

## Acceptance criteria

- `Time.at(0, { in: new SafeBuffer("+01:00") })` and `getlocal(new SafeBuffer("UTC"))` answer as Ruby does, and so does an object with `toStr`.
- `utcOffsetArgument` tests for a String with `rbCheckStringType`, in the order `utc_offset_arg` does.
- An object that is neither a String nor a Numeric still raises "can't convert X into an exact number".
- The new cases fail before the change.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Ruby answers `1970-01-01 01:00:00 +0100`. trails raises "can't convert ActiveSupport::SafeBuffer into an exact number".
