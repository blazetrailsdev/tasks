---
title: "Writebook: declare its two delegations with delegate"
status: claimed
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

The `models` surface (`packages/app-parity/lib/models.ts`) reports two macros of Writebook as missing. The port writes each as a method by hand:

- `delegate :searchable_content, to: :leafable` (`vendor/writebook/v1.2.9/app/models/leaf.rb:8`) is `async searchableContent()` in `examples/electron-writebook/app/models/leaf.ts`.
- `delegate :title, to: :leaf` (`vendor/writebook/v1.2.9/app/models/leafable.rb:11`) is `async title()` in `examples/electron-writebook/app/models/leafable.ts`.

`delegate` (`packages/activesupport/lib/module-ext.ts:11`) exists, but both targets are association readers, which return a Promise in trails, so the generated method would call the name on the Promise. `Delegation.generate` is in `packages/activesupport/lib/delegation.ts`; Rails' is `vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb`.

## Acceptance criteria

- [ ] `Leaf` and `Leafable` declare the two delegations with `delegate.call(this.prototype, …, { to: … })` (`base.prototype` in the `[included]` hook), and the methods written by hand are gone. If `delegate` cannot await an association reader, that is fixed first or filed as the blocker.
- [ ] `pnpm parity:app writebook models` prints 63/63, and the test "finds writebook's unported macros" in `packages/app-parity/test/models.test.ts` expects none.
