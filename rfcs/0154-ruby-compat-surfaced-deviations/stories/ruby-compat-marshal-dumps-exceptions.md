---
title: "ruby-compat-marshal-dumps-exceptions"
status: in-progress
updated: 2026-11-30
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10942
claim: "2026-11-30T15:46:23Z"
assignee: "ruby-compat-marshal-dumps-exceptions"
blocked-by: null
closed-reason: null
---

## Context

`Marshal.dump` of any ruby-compat `Exception` raises
`TypeError: no _dump_data is defined for class NoMethodError`: `wObject`
(`packages/ruby-compat/lib/marshal.ts`, the `tObjectP` arm) only treats
`[object Object]` / `Set` as `T_OBJECT`, and an `Error` tags `[object Error]`.
MRI dumps an exception as a `T_OBJECT` whose message and backtrace are the
hidden ivars `mesg` and `bt` (`vendor/ruby/v3.3.11/marshal.c` `w_objivar`;
`vendor/ruby/v3.3.11/error.c` `exc_initialize` / `id_mesg`, `id_bt`), and
`Marshal.load` restores them.

Blocks `test_correctable_error_objects_are_dumpable`
(`vendor/did_you_mean/v1.6.3/test/core_ext/test_name_error_extension.rb:42-54`),
the last unported test in `packages/did-you-mean/test/core-ext/test-name-error-extension.test.ts`.

## Acceptance criteria

- `Marshal.dump` / `Marshal.load` round-trip a ruby-compat `Exception` (and
  `NameError` / `NoMethodError`, with `name` / `receiver` as MRI keeps them),
  message and backtrace included, as MRI's byte stream does.
- `test_correctable_error_objects_are_dumpable` ported into the did-you-mean
  test file, asserting `original_message` after the round trip.
