---
title: "naming-shape-column-attribute-readers-are-data"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10958
claim: "2026-12-01T13:07:22Z"
assignee: "converge-callback-chain-backref-and-primary-abstract-reset"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:naming-shape --list activerecord-test-support` (2026-11-29, after trails#10918) reports 4 `snake` rows. All four are `declare`d attribute readers on `TestModel` (`packages/activerecord/test/support/migration-helper.ts:37-41`) named after the `test_models` columns that `ActiveRecord::Migration::TestHelper#setup` creates (`vendor/rails/v8.0.5.2/activerecord/test/cases/migration/helper.rb`):

```text
migration-helper.ts:38 favorite_day
migration-helper.ts:39 first_name
migration-helper.ts:41 last_name
migration-helper.ts:42 nick_name
```

A generated attribute reader is spelled as its column (CLAUDE.md § "Generated attribute readers are properties"), so these are data-shaped names, as RFC 0208 rule 4 treats object keys. `nameShape` (`scripts/api-compare/naming-shape.ts`) labels them `snake` because the extractor records a `declare` field like any other member.

## Acceptance criteria

- [ ] `nameShape` does not label as `snake` a `declare`d member of a `Base` subclass whose name is one of the model's column names (read from the canonical schema), or the extractor marks such members as data.
- [ ] `--list activerecord-test-support` reports `snake 0`, and a snake_case method name still labels `snake`.
