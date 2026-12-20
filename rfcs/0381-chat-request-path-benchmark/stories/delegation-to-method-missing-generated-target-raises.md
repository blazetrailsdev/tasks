---
title: "delegation-to-method-missing-generated-target-raises"
status: in-progress
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11636
claim: "2026-12-20T20:50:50Z"
assignee: "chat-bench-cable-pass-rig-run"
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/delegation.ts `Delegation.generate`'s method body checks `!(method in Object(_))` before `sendOrRead`. A target that answers a name only through trails' own method*missing (`Delegation.generateMethodMissing`, `methodMissingPrototype`, `OptionMerger` layers) has no `has` trap, so the delegator raises NoMethodError: `generate(Mid.prototype, ["shout"], { to: "leaf" })` with `leaf` a `generateMethodMissing(Wrapper, "real")` instance raises `undefined method 'shout' for an instance of Wrapper`. Ruby's generated `*.shout` (vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb:136) dispatches through method_missing. Found in review of trails#11619.

Do NOT treat "no property descriptor" as "call": value-returning proxies (`OrderedOptions`, `InheritableOptions`, trailties `Configuration`) hold stored classes and lambdas that must be returned as they are (ordered_options.rb:49), for example `forgeryProtectionStrategy` (request_forgery_protection.rb:79-80).

## Acceptance criteria

- A delegated method to a target that answers through trails' method_missing (respond_to_missing?) is dispatched, not raised.
- A class and a lambda stored in an InheritableOptions delegate target are returned without being called (tests).
- A test in packages/activesupport/test/delegation.trails.test.ts fails before the fix and passes after.
