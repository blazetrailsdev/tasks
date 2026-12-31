---
title: "Routing calls on a block parameter are counted and self.task is an item"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

Two forms that `packages/app-parity/lib/extract-ruby-app.rb` misses, found in the review of trails#12114:

- `RoutesVisitor#draws` counts only calls on `self` (`own_call?`). In
  `with_options(to: "a#w") { |o| o.get "w1"; o.get "w2" }` the calls are on the block's parameter, so the unread item says
  `0 routing calls inside` and the level's total misses two.
- `RakeVisitor#visit_call_node` returns early on any receiver but `Rake::Task` and `Rake::MultiTask`, so `self.task :x` is
  dropped with no item. rake defines that task: `task` is a method of `Rake::DSL` (rake/lib/rake/dsl_definition.rb:59),
  and `self` answers it. `RoutesVisitor#own_call?` already accepts `self`.

## Acceptance criteria

- [ ] A routing call on a parameter of an enclosing block counts in `inside` and in the level's total. A call on any other
      receiver (`r.get("a")` in a `def`, `Other.get "a"`) does not.
- [ ] `self.task`, `self.multitask` and `self.namespace` are read as the bare calls are. `Other.task` is not.
- [ ] A test covers each form.
