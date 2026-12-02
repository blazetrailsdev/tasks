---
title: "DeprecatedConstantProxy is a plain class, and include() finds a feature hook on the module's class"
status: in-progress
updated: 2026-12-01
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [activesupport, ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10989
claim: "2026-12-01T22:56:36Z"
assignee: "deprecated-constant-proxy-drops-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

`ActiveSupport::Deprecation::DeprecatedConstantProxy` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/deprecation/proxy_wrappers.rb:120`) is a `Module` subclass with no instance methods of its own. It overrides `append_features`, `prepend_features` and `extended` so that including the deprecated constant warns and includes the real one.

The port (`packages/activesupport/lib/deprecation/proxy-wrappers.ts:134`) `extends Module`.

`include()` reads a module's hook through `featureHook(mod, "appendFeatures")` (`packages/ruby-compat/lib/include.ts:1543`, `:2136` for `prependFeatures`). Checked against `dist` on trails `b93373ccb0`: it does not find `appendFeatures` when that is a method of the module's class rather than an own member.

## Prior art

`module-feature-hooks-only-dispatch-for-module-instances` (trails#9050) removed `featureHook`'s `instanceof Module` guard, so a plain-object module's own `appendFeatures` is honoured. The remaining gap is narrower: a hook that is a method of the module's class, which is where a Ruby `Module` subclass defines it.

## Acceptance criteria

- [ ] `featureHook` finds `appendFeatures`, `prependFeatures` and `extended` on the class of a class-instance module, the place Ruby finds a `Module` subclass's override.
- [ ] `DeprecatedConstantProxy` does not extend `Module`.
- [ ] `proxy-wrappers.test.ts`'s include, prepend and extend cases pass unchanged.
- [ ] A ruby-compat test covers a class-instance module whose class defines `appendFeatures`.
