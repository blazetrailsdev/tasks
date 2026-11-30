---
title: "set_callback returns __update_callbacks' value, so callback hooks return it"
status: done
updated: 2026-11-30
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10923
claim: "2026-11-29T23:43:37Z"
assignee: "returns-block-detects-nested-final-yield"
blocked-by: null
closed-reason: null
---

## Context

`Callbacks::ClassMethods#set_callback` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/callbacks.rb:737-749`) answers the value of `__update_callbacks` (`:686-691`), the `reverse_each` over `descendants.prepend(self)`. The port's `setCallback` (`packages/activesupport/lib/callbacks.ts:1126`) returns `void`. Every hook that forwards to it is a returns-block gate row that cannot converge until it does: `ExecutionWrapper.to_run` / `to_complete` (`execution_wrapper.rb:17-23`), `Reloader.to_prepare` / `before_class_unload` / `after_class_unload` (`reloader.rb:34-46`), `CurrentAttributes.before_reset` / `resets` (`current_attributes.rb:144-151`), ActiveJob and ActionCable `before_*` / `after_*` / `around_*`, ActiveRecord `transactions.rb` `after_*_commit`, and `middleware/callbacks.rb` `before` / `after`.

## Acceptance criteria

- [ ] `__update_callbacks` and `set_callback` return what Rails returns (the reversed target list), typed accordingly.
- [ ] The forwarding hooks above return `setCallback`'s value.
- [ ] `pnpm parity:api:returns --gate --tighten` narrows the affected packages' marks.
