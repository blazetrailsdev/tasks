---
title: "deprecation-callstack-frames-use-mri-location-format"
status: in-progress
updated: 2026-12-07
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11219
claim: "2026-12-07T15:52:49Z"
assignee: "deprecation-callstack-frames-use-mri-location-format"
blocked-by: null
closed-reason: null
---

## Context

`Location#to_s` (`packages/ruby-compat/lib/backtrace-location.ts`) formats MRI 3.3's
`location_format` (`vendor/ruby/v3.3.11/vm_backtrace.c:388-401`): a backquote, the label, then a closing single quote.
The deprecation reporting locations in `packages/activesupport/lib/deprecation/reporting.ts:65`
and `:100` still quote the label with two single quotes (Ruby 3.4's form). `behaviors.ts:26` raises a
deprecation with `set_backtrace(callstack.map(&:to_s))`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/deprecation/behaviors.rb`), so the
raised exception's backtrace is one `excBacktrace` cannot read back.

## Acceptance criteria

- [ ] Both `toString`s in `reporting.ts` answer MRI 3.3's quoting, or
      reuse `Location`, so a raised deprecation's `excBacktraceLocations` parses every frame.
- [ ] A test raises a deprecation under the `:raise` behavior and reads its locations back.
