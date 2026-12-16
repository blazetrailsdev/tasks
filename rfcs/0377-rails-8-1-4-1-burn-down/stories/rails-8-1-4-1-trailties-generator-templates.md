---
title: "rails-8-1-4-1-trailties-generator-templates"
status: draft
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Follow-up to `rails-8-1-4-1-trailties-generators` (trails#11499), which
converged the generator bodies, templates and tests to v8.1.4.1.

`packages/trailties/lib/test-unit/runner.ts`'s `run` shells out to vitest
rather than porting
`vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/runner.rb`'s `run`.

## Acceptance criteria

- Converge `runner.ts`'s `run` on `runner.rb`, or file why it cannot be.
