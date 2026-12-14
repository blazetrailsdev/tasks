---
title: "deprecation-reads-kernel-caller-locations"
status: draft
updated: 2026-12-12
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["activesupport", "ruby-compat", "actionpack"]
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

Found after trails#11372, which added `rbFCallerLocations` to ruby-compat
(`packages/ruby-compat/lib/backtrace-location.ts`, MRI `rb_f_caller_locations`,
`vendor/ruby/v3.3.11/vm_backtrace.c:1261`).

ActiveSupport still has its own `callerLocations(start, length)`, with its own
`CallerLocation` and `CallSite` types
(`packages/activesupport/lib/deprecation/reporting.ts:8,18,25`). Rails calls
`Kernel#caller_locations`, which answers `Thread::Backtrace::Location`:
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/deprecation/reporting.rb:21,100`,
`deprecation/constant_accessor.rb:13`, `deprecation/proxy_wrappers.rb:23,159-184`.
So trails has two location classes where Ruby has one.

Converged shape: those readers call `rbFCallerLocations`, which takes Ruby's
`start` and `length`, and the three ActiveSupport names are deleted. The other
callers (`module-ext.ts`, `delegation.ts`, `constant-accessor.ts`,
`proxy-wrappers.ts`, actionpack's `abstract-controller/helpers.ts:119` and
`routing/mapper.ts:908`) move with them. The `Thread.each_caller_location`
readers are `thread-each-caller-location`'s.

## Acceptance criteria

- [ ] `rbFCallerLocations` accepts `start` and `length` as MRI does.
- [ ] `callerLocations`, `CallerLocation` and `CallSite` are gone from activesupport, and their callers use ruby-compat's `Location`.
- [ ] The deprecation, delegation and proxy-wrapper tests stay green, and `pnpm parity:api:extra:gate` does not grow.
