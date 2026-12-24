---
title: "The 37 messages, with TypeScript samples"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps: ["strong-migrations-config-and-entry"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:00Z"
assignee: "strong-migrations-error-messages"
blocked-by: null
---

## Context

RFC § Design 3. Upstream: `lib/strong_migrations/error_messages.rb` (368 lines): 17
messages hold migration classes, one (`change_column_default`) a config line, and 19 are
words only. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

The class shape to print is the one the trails generator writes:
`packages/trailties/lib/generators/active-record/migration/templates/`.

## Acceptance criteria

- [ ] `errorMessages` has all 37 keys, in Ruby's order, in camelCase, with camelCase placeholders.
- [ ] A committed JSON fixture holds the 37 Ruby messages, with the script that regenerates it from the vendored file.
- [ ] A test applies the replacement table to each Ruby message and requires the result to equal the trails message exactly. It fails if one word of either side changes.
- [ ] The `addColumnDefaultCallable` template takes the whole `changeColumnDefault` call as its placeholder; the word test handles that one difference by name.
- [ ] `packages/strong-migrations/CLAUDE.md` has the section "Printed migrations are TypeScript" with the table from RFC § Design 3.
