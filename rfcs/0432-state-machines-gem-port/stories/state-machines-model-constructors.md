---
title: "Set the initial state in the Model and Base constructors"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activemodel
packages: ["activemodel", "activerecord", "state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 160
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:07Z"
assignee: "state-machines-model-constructors"
blocked-by: null
closed-reason: null
---

## Context

Upstream overrides `initialize` on each model
(`active_model.rb` and `active_record.rb`, `define_state_initializer`). RFC § 5 explains why
that body is inlined into the two constructors, and why its position matters.

- `ActiveModel::Model`: `packages/activemodel/lib/model.ts:149`.
- `ActiveRecord::Base`: `packages/activerecord/lib/base.ts:1208`. The code goes after
  `assignAttributes` and before `initBlock`.

The Devise lines in `Base` are the precedent: they read the module through `TopLevel`, so
activerecord gains no dependency, and cost nothing for a class that does not use them.

Depends on the operator's answer to RFC Open question 2.

## Acceptance criteria

- [ ] Both constructors inline the upstream bodies, and neither package gains a dependency. Their `@inlinedFrom` tags
      are `read-define-helper-string-bodies`: both bodies are `define_helper` Strings, which `rails-api.json` does not
      record, so the gate rejects the tag.
- [ ] A model without a machine runs no new code beyond one check. The pull request shows a before and after benchmark of `new`.
- [ ] A state given in the attributes is kept, including through an alias. A state set by the caller's block is kept.
- [ ] Under STI, building a subclass through its parent initializes the subclass's machines once.
