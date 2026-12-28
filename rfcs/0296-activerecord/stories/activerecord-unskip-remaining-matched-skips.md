---
title: "activerecord: un-skip the 15 matched-but-skipped cases outside delegation_test.rb"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: ["psych-load-and-safe-load", "association-async-load-target-uses-async-executor"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 296bd62ad9): every skip the story owns is gone. The attribute_methods, relations, has_many_through, yaml_serialization and migration cases it lists are live; the first four files' cases were run and pass (trails#8819 and trails#11574 did most of them), the bulk-alter migration cases need PG or MySQL and were only read. The two 'empty on disable joins through' cases are registered as permanently unported (packages/activerecord/parity.config.ts:40). The three 'async load' association cases are still skipped and belong to association-async-load-target-uses-async-executor, whose acceptance criteria unskip them."
---

## Context

`pnpm parity:test --package activerecord` counted **64 skipped** at authoring (61 once trails#8317
registers the access-control trio as unportable); outside `relation/delegation_test.rb` (46):

- `attribute_methods_test.rb` (3) — "attribute keys on a new instance", "undeclared attribute method does not
  affect respond_to? and method_missing", "non-attribute read and write".
  The access-control trio is permanently unportable (CLAUDE.md § "Method visibility is compile-time
  only"): trails#8317 moved it, with "bulk updates respect access control", into the unported register
  under `PERMANENT-SKIP:` lines, so it is no longer counted among the matched skips. The `method_missing` one ports the assertions CLAUDE.md § "Records are not Proxies" says do not depend on the hook.
- `associations/has_many_through_disable_joins_associations_test.rb` (2) — "empty on disable joins through",
  "… using custom foreign key".
- `migration_test.rb` (2) — "changing columns", "changing column null with default".
- `relations_test.rb` (2) — "to yaml" (Psych, `relations.test.ts:200`) and "first or initialize with
  block" (`relations.test.ts:1913`).
- `has_many_associations_test.rb` "async load has many", `belongs_to_associations_test.rb` "async load
  belongs to", `has_one_associations_test.rb` "async load has one" — the `load_async` association arms
  (`association-async-load-target-uses-async-executor`, RFC 0155).
- `has_many_through_associations_test.rb` "collection exists".
- `yaml_serialization_test.rb` (2) — "active record relation serialization", "deserializing rails v1
  mysql yaml" (Psych).

(`it.skip` cases whose Rails twin is in the unported register — Marshal, private-method proxies — are
not among the 64; the `unported-tests` stories own them.)

## Acceptance criteria

- [ ] Every counted skip is removed and the case passes with Rails' body. The four access-control cases are not counted: they stay `it.skip` under `PERMANENT-SKIP:` and in the unported register.
- [ ] `pnpm parity:test` activerecord skipped **0**.

## Verification

```bash
pnpm parity:test --package activerecord --missing && pnpm parity:test:assertions
```
