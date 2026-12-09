---
title: "Deprecation proxy wrappers render inspect through rbInspect, not a local helper"
status: in-progress
updated: 2026-12-09
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11306
claim: "2026-12-09T20:00:52Z"
assignee: "active-support-rb-remaining-singletons"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/deprecation/proxy-wrappers.ts:12-17` defines a module-private `inspect(value)` helper: strings through `JSON.stringify`, `null` / `undefined` as `nil`, arrays recursively, everything else through `String(value)`. Three ported bodies call it where Rails calls Ruby's `inspect`:

- `DeprecationProxy#inspect` — `target.inspect` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/deprecation/proxy_wrappers.rb:17-19`).
- `DeprecatedInstanceVariableProxy#warn` — `Args: #{args.inspect}` (`proxy_wrappers.rb:101`).
- `DeprecatedConstantProxy#inspect` — `target.inspect` (`proxy_wrappers.rb:141-143`).

The helper is an invented abstraction Rails does not have, and it diverges from Ruby's `inspect` for every value that is not a string, nil or an Array of those: a Hash or plain object renders `[object Object]`, a Symbol-colon string, a class, a record and a number with Ruby formatting all differ. ruby-compat already ports `rb_inspect` as `rbInspect` (`packages/ruby-compat/lib/object.ts:1666`).

Found while converging `DeprecatedConstantProxy` off the `Module` carrier (trails#10989).

## Acceptance criteria

- [ ] The module-private `inspect` helper in `proxy-wrappers.ts` is deleted.
- [ ] `DeprecationProxy#inspect`, `DeprecatedConstantProxy#inspect` and `DeprecatedInstanceVariableProxy#warn` call `rbInspect` from `@blazetrails/ruby-compat/object`.
- [ ] A test in `proxy-wrappers.trails.test.ts` asserts the `Args:` rendering for a plain-object argument, and `inspect()` of a proxy whose target is a plain object, against what `ruby -e` prints.
- [ ] Existing `proxy-wrappers.test.ts` and `deprecation.test.ts` pass unchanged.
