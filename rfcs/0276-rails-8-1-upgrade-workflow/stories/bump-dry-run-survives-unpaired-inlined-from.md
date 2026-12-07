---
title: "bump-dry-run-survives-unpaired-inlined-from"
status: closed
updated: 2026-12-07
rfc: "0276-rails-8-1-upgrade-workflow"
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
closed-reason: "FALSIFIED: folded into rails-8-1-entry-checks, shipped by trails#11245"
---

## Context

`pnpm parity:bump:dry-run --source rails --ref v8.1.4.1` (2026-12-07, report
`vendor/rails/bump-ledger/reports/rails-v8.0.5.2-v8.1.4.1.2026-12-07.json`)
aborts the candidate `parity:api --calls` step with

```text
Error: @inlinedFrom was never compared, no Rails `initialize` paired:
activerecord/normalization.ts NormalizedValueType#constructor
```

The tag is `@inlinedFrom ActiveModel::Type::SerializeCastValue#initialize
rails/v8.0.5.2/activemodel/lib/active_model/type/serialize_cast_value.rb:41-44`
(`packages/activerecord/lib/normalization.ts:87`). At v8.1.4.1 that pairing no
longer resolves, so the candidate call-mismatch, call-argument, ruby-compat
call, arm, missing-throw, returns-block and the rest of the call-derived gates
all run without `call-arg-mismatches.json` / `call-skeletons.json` and are
unmeasured. That blocks `rails-8-1-entry-checks`' "every call-derived gate is
measured" criterion.

## Acceptance criteria

- The dry run tolerates (or the extractor correctly pairs) an `@inlinedFrom`
  whose Rails `initialize` moved or vanished at the candidate ref, reporting it
  as a finding the flip PR fixes rather than aborting `parity:api --calls`.
- A fresh `pnpm parity:bump:dry-run --source rails --ref v8.1.4.1` shows every
  call-derived gate measured on the candidate side.
