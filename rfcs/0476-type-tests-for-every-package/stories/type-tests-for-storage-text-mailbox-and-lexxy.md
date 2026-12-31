---
title: "Active Storage, Action Text, Action Mailbox and lexxy have type tests"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["activestorage", "actiontext", "actionmailbox", "lexxy"]
deps: ["type-tests-with-a-model-run-under-trails-tsc"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12100
claim: "2026-12-31T01:00:02Z"
assignee: "callback-objects-and-listeners-type-their-parameters"
blocked-by: null
closed-reason: null
---

## Context

`activestorage`, `actiontext`, `actionmailbox` and `lexxy` are on `parity/type-tests-pending.json`: no `packages/<name>/dx-tests`. `packages/kaminari/dx-tests/readme.test-d.ts:1` and `packages/turbo/dx-tests/readme.test-d.ts:1` show the shape. A model that calls `hasOneAttached` or `hasRichText` belongs in `dx-tests/virtualized/`, which compiles with `trails-tsc` (`scripts/type-tests/virtualized.ts:1`). `ActiveStorage::Attached::Macros` is `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/attached/model.rb`; `has_rich_text` is `vendor/rails/v8.1.4.1/actiontext/lib/action_text/attribute.rb`.

## Acceptance criteria

- Each of the four has a type test of its README's or guide's main calls, with a `@ts-expect-error` for a call Ruby rejects.
- The four leave `parity/type-tests-pending.json`.
- A loose type a test finds is fixed, types only, or has its own story.
