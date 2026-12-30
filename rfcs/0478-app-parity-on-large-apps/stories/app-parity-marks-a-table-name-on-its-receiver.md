---
title: "A table name or abstract flag is recorded for the class it is set on"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12080
claim: "2026-12-30T19:57:35Z"
assignee: "app-parity-marks-a-table-name-on-its-receiver"
blocked-by: null
closed-reason: null
---

## Context

`visit_call_node` in `packages/app-parity/lib/extract-ruby-app.rb` passes a call to `mark_owner`
when its receiver is `self`, or the parameter of an `included` hook. `mark_owner` records
`table_name=` and `abstract_class=` for the class being read. Two rare forms are read wrongly:

```ruby
class A < B
  def self.inherited(k)
    k.class_eval { self.table_name = "zz" }
  end
end

class L < B
  L.table_name = "x"
end
```

- `A` gets `table: "zz"`. In the block `self` is the subclass, so nothing is set on `A`. Setting
  `abstract_class` there marks `A` abstract too.
- `L` gets no table, because its receiver is a constant. It did before trails#12080, so this is a
  regression.

`modelColumns` (`packages/app-parity/lib/models.ts`) and `packages/app-parity/lib/readiness.ts` read
`table`, and `packages/app-parity/lib/scaffold.ts` reads `abstract`. A wrong value compares a model with
another table, or scaffolds it as abstract.

`table_name=` sets the name on its receiver:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb`, `def table_name=(value)`.

## Acceptance criteria

- [ ] A `table_name=` or `abstract_class=` on `self` in a `class_eval`, `class_exec`, `module_eval`,
      `module_exec`, `instance_eval` or `instance_exec` block of the parameter of an `inherited`,
      `extended` or `prepended` hook is not recorded for the class that defines the hook.
- [ ] The same call in such a block in an `included` hook still counts for the concern.
- [ ] A call whose receiver is the name of the class being read is recorded for that class.
- [ ] A test covers each form.
