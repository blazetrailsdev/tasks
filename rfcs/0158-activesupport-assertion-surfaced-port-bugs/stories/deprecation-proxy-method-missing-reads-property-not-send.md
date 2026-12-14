---
title: "DeprecationProxy#method_missing reads a property instead of __send__"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 50
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

Rails' `ActiveSupport::Deprecation::DeprecationProxy#method_missing` is
`warn caller_locations, called, args; target.__send__(called, *args, &block)`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/deprecation/proxy_wrappers.rb:22-25`).

trails' `DeprecationProxy.methodMissing`
(`packages/activesupport/lib/deprecation/proxy-wrappers.ts`, ~line 48-55)
reads `target[called]` and applies it if it is a function, else returns the
value. That is not a send: a data property is answered rather than raising,
and a Ruby method ruby-compat dispatches by table (`Object#to_s` on a plain
object, `new` on a class) is missed. trails#11356 tried `rbObjMethod` /
`rbFSend` here and reverted because `DeprecatedObjectProxy` over `{}`
(`deprecation.test.ts` "DeprecatedObjectProxy", Rails' `Object.new`) calls
`to_s`, which ruby-compat has no entry for on a plain object.
`DeprecatedConstantProxy#method_missing` (`:183-186`) already converged to
`rbObjMethod(target, called).call(...args)` in trails#11356.

## Acceptance criteria

- `DeprecationProxy.methodMissing` dispatches as `__send__` does, through the
  same ruby-compat send `DeprecatedConstantProxy` uses.
- `Object#to_s` answers for a plain-object receiver in ruby-compat's send
  (`rb_any_to_s`, `vendor/ruby/v3.3.11/object.c`), so "DeprecatedObjectProxy"
  in `deprecation.test.ts` passes on the send.
- `deprecation.test.ts`, `deprecation/proxy-wrappers.test.ts` and
  `proxy-wrappers.trails.test.ts` pass.
