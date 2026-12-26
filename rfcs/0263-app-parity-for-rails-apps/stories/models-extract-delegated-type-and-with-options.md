---
title: "models-extract-delegated-type-and-with-options"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11891
claim: "2026-12-26T17:33:06Z"
assignee: "app-parity-first-npm-release"
blocked-by: null
closed-reason: null
---

## Context

`MacroCall` in `packages/app-parity/lib/extract-ruby-app.rb` (trails#11867) records the macros `models-ruby-macro-extract` lists. Two forms Rails models use are not read, so the models surface would not report them as missing:

- `delegated_type` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/delegated_type.rb:231`), which declares a polymorphic `belongs_to`. Writebook's `Leaf` and `Edit` use it (`vendor/writebook/v1.2.9/app/models/leaf.rb:5`, `edit.rb:3`).
- `with_options` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/with_options.rb`). A macro called on its block parameter (`o.validates :x`) is skipped, because `AppVisitor#visit_call_node` reads only calls with no receiver or `self`. A receiverless one in the block is recorded without the options `with_options` adds.

## Acceptance criteria

- [ ] `delegated_type` is recorded as `{ macro, name, options, line }`, with its `types:` and other options.
- [ ] A macro inside a `with_options` block, called on the block parameter or with no receiver, is recorded with the merged options. The call's own options win.
- [ ] Fixture tests cover both, and Writebook's `Leaf` and `Edit` rows include `delegated_type`.
