---
title: "The private methods of trailties nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                        | Ruby                                                                  |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `AppBase#dockerfileChownDirectories` (`packages/trailties/lib/generators/app-base.ts:1049`) | `vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb:817` |
| `Runner.isPathArgument` (`packages/trailties/lib/test-unit/runner.ts:212`)                  | `vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/runner.rb:128`    |

A search of the vendored Ruby source, tests aside, found no caller for them there either.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
