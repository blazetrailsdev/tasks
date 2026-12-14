---
title: "A Module defining method_missing gets its Proxy from a hand-written included block (RoutingAssertions, TestFixtures) instead of from append_features"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["actionpack", "activerecord"]
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Restated 2026-12-07 against trails `159a4e5e22`, after trails#11215 deleted the
`Module` carrier. The original premise (a Proxy spliced beneath a carrier link)
is gone; the hand-written `included` block that places the Proxy is not.

Ruby dispatches `method_missing` for any module that defines it, with no hook on
the includer. In trails:

- `ActionDispatch::Assertions::RoutingAssertions`
  (`packages/actionpack/lib/action-dispatch/testing/assertions/routing.ts:272`,
  `spliceMethodMissing`, `@noRailsEquivalent PERMANENT`) is placed by a
  `Concern.included.call(RoutingAssertions, null, ...)` block
  (`routing.ts:425-435`, `@inventedArm if — PERMANENT`). Rails'
  `RoutingAssertions` has **no** `included do` block
  (`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/testing/assertions/routing.rb:15-16`);
  `method_missing` is at `routing.rb:265-271`.
- `packages/actionpack/lib/action-dispatch/testing/integration.ts:822` defines a
  second `spliceMethodMissing` and calls both at module eval
  (`integration.ts:872`, `:891`).
- `ActiveRecord::TestFixtures`' `included` block
  (`packages/activerecord/lib/test-fixtures.ts:482`) is the other host
  (`activerecord/lib/active_record/test_fixtures.rb:26-42`).

The per-class decision for each definer is in
`docs/method-missing-definers.md` (CLAUDE.md § "Ruby protocol methods with a
different JS mechanism").

## Acceptance criteria

- No `included(null, …)` call in `testing/assertions/routing.ts` exists only to
  place the Proxy; the splice happens where the module is included
  (`rbModAppendFeatures` for a plain-object module defining `methodMissing`, or
  the one includer site Rails' ancestry implies).
- One `spliceMethodMissing`, not two.
- `TestFixtures`' `included` block holds only what `test_fixtures.rb:26-42` holds.
