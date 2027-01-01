---
title: "scaffold keeps the include of a class that is no model"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

```ruby
class MakeBook
  include Interactor
  def call = context.book = 1
end
```

`trails-parity scaffold` writes this class in `lib/` with `call()` only. The `include` is gone,
without a `TODO`, although the README says that a module with no port is declared as `any`
under one. Nothing tells the porter where `context` came from.

`with_owner` in `packages/app-parity/lib/extract-ruby-app.rb` collects includes only where it is
`@declaring`: in a model file, in a module, or when the config lists macros.

## Acceptance criteria

- [ ] An `include` or `extend` of any class of `app/` or `lib/` is scaffolded: imported when
      trails or the app has the module, and under the usual `TODO` when neither does.
- [ ] `include Singleton` and `include Comparable`, which ruby-compat covers or JavaScript does
      not need, get no `TODO`.
- [ ] The scaffolded file type-checks.
- [ ] No score changes.
