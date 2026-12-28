---
title: "Triage the extra surface of trailties and activesupport files with no Rails counterpart"
status: ready
updated: 2026-07-30
rfc: "0332-parity"
packages: ["trailties", "activesupport"]
cluster: null
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra` counts the public names in TypeScript files that no Rails file maps onto, in its `NoCntrp` column. Nobody has sorted them. The column was 1,971 in August. In main's CI at trails `dfe898c189` it is smaller, and activerecord, arel, activemodel, actionpack, actionview and globalid are at zero:

| package                      | NoCntrp |
| ---------------------------- | ------: |
| `activerecord-test-support`  |     161 |
| `trailties`                  |     100 |
| `turbo-rails`                |      94 |
| `activesupport`              |      84 |
| `ruby-compat`                |      76 |
| `date`                       |      75 |
| `rails-html-sanitizer`       |      35 |
| `libxml-ruby`                |      32 |
| `sqlite3`                    |      30 |
| `erubi`                      |      30 |
| `loofah`                     |      21 |
| `solid-cable`                |      14 |
| 13 more packages, 8 or fewer |      43 |

## Acceptance criteria

- Each file with no Rails counterpart in `trailties` and `activesupport` (184 names) is put in one class: (a) no Rails equivalent is possible, and the declaration gets a `@noRailsEquivalent` receipt; (b) trails invention, which gets a convergence story; (c) Rails does have the file, and the mapping is fixed.
- The PR holds only (a) and (c). Nothing is tagged only to lower the number.
- The PR reports the column for each package before and after. `turbo-rails`, `date` and `activerecord-test-support` each get a story, or a line that says why not.
