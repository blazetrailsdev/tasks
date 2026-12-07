---
title: "responders: port respond_with_test.rb"
status: ready
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders"]
deps: [responders-respond-with]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/test/action_controller/respond_with_test.rb` is 847 lines, the bulk of
responders' coverage of `Responder` and `RespondWith`. Uses
`test/support/models.rb` (from `responders-package-setup`).

## Acceptance criteria

- Every test in the file ported under its Rails name and passing.
- Any implementation gap found is fixed in this PR when under the LOC
  ceiling, otherwise filed against this RFC.
- The rest of `vendor/responders/v3.2.1/test/test_helper.rb` lands in
  `packages/responders/test/test-helper.ts`: `ApplicationController`'s
  `respond_to :html, :xml` (`:35`, dropping its `@missingRailsCall respondTo` receipt) and the
  `ActiveSupport::TestCase` `setup { @routes = Responders::Routes }` (`:38-44`), as each test
  case's routes. `ENV["RAILS_ENV"] = "test"` (`:8`) is already true under Vitest.
