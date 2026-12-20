---
title: "delegation-method-missing-target-returns-function"
status: closed
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11619
claim: "2026-12-20T13:21:21Z"
assignee: "delegation-method-missing-target-returns-function"
blocked-by: null
closed-reason: "FALSIFIED: a JS Proxy get trap returns a method and a stored function identically, so a delegated name with no property descriptor cannot be told apart for calling; treating it as a call invokes classes and lambdas stored in OrderedOptions/InheritableOptions/Configuration (ordered_options.rb:49, request_forgery_protection.rb:79-80). The trails-side method_missing gap is filed as delegation-to-method-missing-generated-target-raises."
---

## Context

packages/activesupport/lib/delegation.ts `sendOrRead`: a delegated method whose target is a
method*missing-style object (a Proxy with `has`/`get` traps and no own or prototype
descriptor for the name) returns the target's function instead of calling it.
`Delegation.generate(Mid.prototype, ["name"], { to: "leaf" })` with `leaf` such a Proxy
answers `mid.name()` with `() => "leaf"`, not `"leaf"`. Ruby's generated `*.name`
(vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb:136) always calls
the method, method_missing included. Found in review of trails#11613.

## Acceptance criteria

- A delegated method to a method_missing-style target calls the target's method and returns its result.
- A test in packages/activesupport/test/delegation.trails.test.ts fails before the fix and passes after.
