---
title: "ruby-compat: include() skips a module already in the ancestry, so super cannot cycle"
status: draft
updated: 2026-12-13
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbCallSuper` (`packages/ruby-compat/lib/include.ts`) recurses forever when one function reaches a
class through two modules with another module's method of the same name between them, because each
function has one seat slot. Found in review of trails#11390, whose `LazyRouteSet#methodMissingModule`
(`packages/trailties/lib/engine/lazy-route-set.ts`) began calling `rbCallSuper` in its else arms:

    include(V, a.urlHelpers(false));
    include(V, b.urlHelpers(true));
    include(V, a.urlHelpers(true));

`a` and `b` are two `LazyRouteSet`s. `a`'s `methodMissing` is seated over `b`'s and `b`'s over `a`'s.
Then `new V().methodMissing("nope")` raises `RangeError: Maximum call stack size exceeded` and
`rbObjRespondTo(v, "nope")` raises a `TypeError`. The non-interleaved order works.

Ruby cannot cycle: both of `a`'s generated modules hold the same `@method_missing_module`
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/lazy_route_set.rb:136-139`), and
`rb_include_module` (`vendor/ruby/v3.3.11/class.c:1179`) skips a module already in the ancestry.
No code in the repo includes in this order today.

## Acceptance criteria

- Including a module whose prepended or included module is already in the class's ancestry does not
  copy that inner module's methods again or re-seat them.
- The three includes above raise `NoMethodError` from `methodMissing("nope")`, and
  `rbObjRespondTo(v, "nope")` answers `false`, with a ruby-compat test that fails before the fix.
