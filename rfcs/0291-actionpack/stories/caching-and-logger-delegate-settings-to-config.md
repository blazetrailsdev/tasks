---
title: "AbstractController Caching and Logger delegate settings to config, not configAccessor"
status: draft
updated: 2026-12-18
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 seats `AbstractController::Caching` and `AbstractController::Logger`
settings with `singleton_class.delegate :x, :x=, to: :config` and
`delegate :x, :x=, to: :config`
(`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/caching.rb`,
`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/logger.rb`). trails
still calls `configAccessor` (`packages/actionpack/lib/abstract-controller/caching.ts:78-84`,
`packages/actionpack/lib/abstract-controller/logger.ts:18`), which always
writes its default through `config` and so clobbers an existing value. trails#11552
converged the same shape in `request-forgery-protection.ts` with
`delegate.call(base, "x=", "x", { to: "config" })` on the class and prototype.

## Acceptance criteria

- [ ] caching.ts and logger.ts seat their settings by `delegate` to `config` on
      the class and on instances, as Rails 8.1 does, and no longer call
      `configAccessor`.
- [ ] The `configAccessor` member drops from their host interfaces and from
      `ActionController::Base`'s statics if nothing else uses it.
