---
title: "Delegation.generate: a reader-then-writer delegate on a class is a property"
status: draft
updated: 2026-12-18
rfc: "0299-activesupport"
cluster: null
packages: []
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

Rails 8.1 seats class-level config settings with
`singleton_class.delegate :x, :x=, to: :config`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/request_forgery_protection.rb:77-78`
onward). In trails, `Delegation.generate`
(`packages/activesupport/lib/delegation.ts`, the `[^\]]=$` writer branch and
the `decide` getter) makes the reader a property only when the writer already
exists on the owner. With Rails' reader-first order on a class owner,
`decide` returns the method (`this === owner`), so `Base.x` reads a function.
`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts`'s
`included` hook therefore passes `("x=", "x")`.

## Acceptance criteria

- [ ] `delegate.call(klass, "x", "x=", { to: "config" })` leaves `klass.x` a
      property that reads `klass.config().x`.
- [ ] The RFP `included` hook passes `"x", "x="` in Rails' order.
