---
title: "Unpark callbacks_test around_deliver-before-rescue_from now that stubAnyInstance intercepts new"
status: draft
updated: 2026-11-29
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#10885 made `stubAnyInstance` intercept `rbClassNewInstance(klass, …)` (Mail's `delivery_method` builds through it), and unparked two `delivery_methods_test.rb` tests. A third test parked under `// BLOCKED: stub-any-instance-does-not-intercept-js-new` was left skipped: `packages/actionmailer/test/callbacks.test.ts:96-110`, "around_deliver is called before rescue_from on deliver! exceptions" (`vendor/rails/v8.0.5.2/actionmailer/test/callbacks_test.rb`). Its body calls `stubAnyInstance(TestMailer, …)` with a sync block and runs `deliverNow()` AFTER the block returns, so the stub is already restored. Rails wraps the delivery inside the `stub_any_instance` block.

## Acceptance criteria

- The test body mirrors the Rails test: `deliverNow()` is awaited inside the `stubAnyInstance` / `stub(instance, "deliverBang", …)` blocks (both accept async blocks).
- The BLOCKED comment and `it.skip` are removed; the name stays unchanged and the test passes.
