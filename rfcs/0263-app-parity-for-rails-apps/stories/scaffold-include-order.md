---
title: "Write a scaffolded model's includes in the order Ruby resolves them"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity scaffold` (`packages/app-parity/lib/scaffold.ts`, `ScaffoldedFile#macros`
and `#moduleFor`) writes `include` rows in source order. The files load and score
100%, but a method two modules share resolves to the wrong one.

- `include A, B` is written as `include(this, A); include(this, B);`. Ruby includes
  the arguments last to first (`vendor/ruby/v3.3.11/eval.c:1139`, the
  `while (argc--)` of `rb_mod_include`), so `A` wins a shared method. In trails the
  later `include` wins, so `B` does. `app/models/leaf.rb:2`, `book.rb:2` and
  `user.rb:2` of `vendor/writebook/v1.2.9` are written this way.
- `moduleFor` puts `extend(base, ClassMethods)` ahead of everything else in the
  `[included]` hook. Rails includes the concern's dependencies, then extends
  `ClassMethods`, then runs the `included` block
  (`activesupport/lib/active_support/concern.rb:135-138`). As written, a class method
  of a dependency overrides the concern's own, and a macro above `include Dep` runs
  before it.

Converged shape, for `include A, B` in a class: `include(this, B); include(this, A);`.
For a concern's hook: its `include` rows, then `extend(base, ClassMethods)`, then its
other macros.

## Acceptance criteria

- The names of one `include` call are written last to first. Separate `include` calls
  keep their source order.
- A concern's `[included]` hook holds its `include` rows, then `extend`, then the other
  macros in source order.
- A test loads the scaffolded files and shows that the module Ruby would pick wins, for
  an `include A, B` and for a class method a concern shares with its dependency.
- The scaffolded `vendor/writebook/v1.2.9` stays at 100% on models and schema.
