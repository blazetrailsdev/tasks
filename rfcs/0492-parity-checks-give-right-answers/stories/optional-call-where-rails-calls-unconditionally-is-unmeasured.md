---
title: "An optional call (?.()) where Rails calls unconditionally is unmeasured and cannot carry a receipt"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

Found while shipping `test-fixtures-is-a-live-module-so-before-setup-reaches-super` (trails PR 8355).

Rails' `ActiveRecord::TestFixtures#before_setup` is `setup_fixtures; super` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/test_fixtures.rb:9-12`). The `super` is unconditional. trails' port in `packages/activerecord/lib/test-fixtures.ts` was `TestFixtures.superMethod(this, "beforeSetup")?.()`, and `SharedRoutes#beforeSetup` (`packages/actionpack/test/support/abstract-unit.ts`) had the same `?.()`. An optional call turns a Ruby `NoMethodError` into a silent skip. It is a guard Rails does not have.

No gate measures it, and no receipt can record it:

- `pnpm parity:api:calls` and `pnpm parity:api:calls:args` see `super` called with Rails' arguments and report nothing.
- Adding `@missingRailsArgs super — CONVERGEABLE <story-id>` to the function reds `parity:api:calls:args` ("STALE @missingRailsArgs tag(s) whose call site no longer flags") and `parity:api:receipts:gate` ("@missingRailsArgs receipts suppressing no flag").
- `blazetrails/no-freeform-comments` strips a prose comment.

So the deviation shipped with its story id only in the PR body, which is the place CLAUDE.md says a deviation must not be justified.

The call extractor is `packages/parity/lib/api-compare/extract-ts-api.ts`; the receipt audit is `packages/parity/lib/api-compare/receipt-audit.ts`; the argument lint is `packages/parity/lib/api-compare/lint-call-args.ts`.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- Both known instances are converged (trails#8373), and no `superMethod(...)?.()` is left in the tree. There is still no gate.

## Acceptance criteria

- [ ] A TS call spelled `x?.()` or `x?.m()` where the Ruby call is unconditional (no `&.`, no `respond_to?` / `defined?` guard in the Ruby body) is reported, as a row of the call-argument gate or by a lint of its own. `superMethod(...)?.()` against a bare Ruby `super` is the first case it must catch, pinned by a fixture.
- [ ] The row is receiptable at the call site with the existing `PERMANENT | CONVERGEABLE <story-id>` shape, and the receipt is not reported stale while the optional call is there.
- [ ] The gate starts at its measured count and is only-shrink.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The two `superMethod(...)?.()` sites the story gives as examples are gone from the tree. No comparison reads an optional call yet, so the gap is still open. Use a fixture to show it.
