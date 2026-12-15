---
title: "Converge CollectionProxy insert/upsert to Rails 8.1 (reset + unpersisted deprecation) and port 12 InsertAllTest cases"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11471
claim: "2026-12-15T16:22:18Z"
assignee: "collection-proxy-insert-upsert-reset-and-unpersisted-deprecation"
blocked-by: null
closed-reason: null
---

## Context

trails#11461 burned down `insert_all.rb` to Rails v8.1.4.1 but left 12 upstream-added
`InsertAllTest` cases unported, because each exercises the 8.1
`CollectionProxy#insert*` / `#upsert*` overrides
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/collection_proxy.rb:1132-1149`):

```ruby
%w(insert insert_all insert! insert_all! upsert upsert_all).each do |method|
  def #{method}(...)
    if @association&.target&.any? { |r| r.new_record? }
      ActiveRecord.deprecator.warn("Using #{method} on association ... with unpersisted records ...")
      scope.#{method}(...)
    else
      scope.#{method}(...).tap { reset }
    end
  end
end
```

trails' `packages/activerecord/lib/associations/collection-proxy.ts` still forwards these
six names through `delegateMethods` (~line 487), with no deprecation and no `reset`.

Unported tests (`vendor/rails/v8.1.4.1/activerecord/test/cases/insert_all_test.rb`):

- `test_insert_all_resets_relation` (:804), `test_upsert_all_resets_relation` (:844)
- `test_insert_all_with_unpersisted_records_triggers_deprecation` (:952) and its nine siblings
  through `test_upsert_without_unpersisted_records_has_no_deprecation` (:1058)

## Acceptance criteria

- [ ] `CollectionProxy` defines `insert`, `insertAll`, `insertBang`, `insertAllBang`, `upsert`,
      `upsertAll` as Rails does (deprecation warning arm with Rails' message; else
      `scope.<method>(...)` then `reset`), removed from `delegateMethods`.
- [ ] The 12 tests above are ported to `packages/activerecord/test/cases/insert-all.test.ts`
      with Rails' names and skips (`supports_insert_on_duplicate_skip?` / `_update?`).
- [ ] Coordinate with `rails-8-1-4-1-activerecord-associations`, which owns `collection_proxy.rb`'s
      ledger rows: if that story lands the override first, this story is the test port only.
