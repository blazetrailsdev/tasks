---
title: "deprecate_methods wraps accessor properties; HashConfig#pool uses deprecate"
status: draft
updated: 2026-12-15
rfc: "0299-activesupport"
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

`HashConfig#pool` (`packages/activerecord/lib/database-configurations/hash-config.ts`) warns by hand:
`deprecator().deprecationWarning("pool", ":maxConnections")`. Rails declares it as
`alias :pool :max_connections` + `deprecate pool: :max_connections, deprecator: ActiveRecord.deprecator`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/database_configurations/hash_config.rb:84-85`).

The hand-written warning exists because `Deprecation#deprecateMethods`
(`packages/activesupport/lib/deprecation/method-wrappers.ts`) reads `targetModule[methodName]`,
which invokes a getter on the prototype, and replaces the member with a plain function. A config
reader in trails is an accessor property (root CLAUDE.md § "Generated attribute readers are properties"),
so `deprecate` cannot wrap one. Rails' `deprecate_methods`: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/deprecation/method_wrappers.rb`.

## Acceptance criteria

- [ ] `deprecateMethods` wraps an accessor: read the descriptor with `Object.getOwnPropertyDescriptor`,
      and redefine its `get` (and `set`) to warn before delegating, as it does for a method.
- [ ] `HashConfig` declares `pool` as the Rails alias of `maxConnections` and calls
      `deprecate.call(HashConfig, { pool: ":maxConnections", deprecator: deprecator() })`; the hand-written
      warning is removed.
- [ ] `HashConfigTest > pool is deprecated` still passes.
