---
title: "Querying#with forwards a block to Object#with (Rails 8.1)"
status: in-progress
updated: 2026-12-08
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11259
claim: "2026-12-08T18:37:23Z"
assignee: "bump-ledger-skips-removed-units-in-surface-gates"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 gives `ActiveRecord::Querying#with` its own body
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/querying.rb:26-36`):

```ruby
def with(...)
  return super if block_given? && defined?(super)
  all.with(...)
end
```

so with a block and ActiveSupport's `Object#with`
(`activesupport/lib/active_support/core_ext/object/with.rb`) loaded, a model
class's `with` is the attribute-swapping `Object#with`, not the CTE builder.
trails' `packages/activerecord/lib/querying.ts:946-951` (`withCte`, exported
as `with`) takes CTEs only, so the block-param ratchet reds on
`base.rb with → with` and `querying.rb with → with` (dry run 2026-12-08,
"Rows on a pair the ledger does not hold"). The pair is not in the bump
ledger, so the flip (`flip-the-rails-ref-to-v8-1-4-1`) cannot ship until this
lands.

## Acceptance criteria

- `Querying.with` takes a trailing block (ruby-compat `block()` on the
  `*args` tail), and with a block dispatches to the `Object#with` port
  (`packages/activesupport/lib/core-ext/object/with.ts`) as Rails' `super`;
  otherwise `this.all().with(...)`.
- The local stays named `with`, not `withCte`.
- `pnpm parity:api:blocks` reports no `with` row for `base.rb` / `querying.rb`.
- Rails' test for the block arm is ported if one exists at v8.1.4.1.
