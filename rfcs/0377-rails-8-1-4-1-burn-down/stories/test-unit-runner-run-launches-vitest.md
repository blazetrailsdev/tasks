---
title: "TestUnit::Runner.run launches vitest instead of Minitest's autorun"
status: closed
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: "PERMANENT: TestUnit::Runner.run launches vitest. Ruled by the operator and recorded in packages/trailties/CLAUDE.md; its receipts are PERMANENT (trails#11533)."
---

## Context

`packages/trailties/lib/test-unit/runner.ts`'s `run` starts vitest as a child process. Rails' `run` (`vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/runner.rb`) requires `active_support/testing/autorun`, sets `@@load_test_files = true`, and in `at_exit` replaces `ARGV` with the arguments for Minitest, which loads and runs the files in the same process.

It cannot be ported as written while Minitest is not ported: vitest is the runner, it has its own command line, and test files that import `vitest` only run inside a vitest worker. That is why `run` also holds `testLocations`, `nameFilter` and `rejectUnknownOptions`, which do the work Minitest's option parser and the `CompositeFilter` do in Rails.

This is the remainder of `rails-8-1-4-1-trailties-generator-templates`, whose criterion was to converge `run` or file why it cannot be.

## Acceptance criteria

- The operator rules on whether `run` stays a vitest launcher. If it does, the reason is recorded in `packages/trailties/CLAUDE.md`, the `@inventedArm ... PERMANENT` tags on `run` cite it, and this story closes as `PERMANENT:`.
- If it does not, `run` converges on the Rails body.
