---
title: "Singular reader types AssociationNotLoaded / Preloaded converge or are ratified"
status: blocked
updated: 2026-12-08
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waiting on trails#11265 (open, unmerged): AssociationNotLoaded / Preloaded and their CONVERGEABLE receipts exist only on that PR's branch, not on origin/main, so there is nothing to converge from main and PRs may not stack. Unblock when trails#11265 merges."
closed-reason: null
---

## Context

Rails' singular association reader loads synchronously
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/singular_association.rb:7-15`),
so a view reads `book.author.name` with no preload. In trails an unloaded
reader answers a promise, so trails-tsc types it `Target | AssociationNotLoaded<Target, Hint>`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`,
`renderSingularAssoc`). `Hint` names the controller fix, and
`Preloaded<T, K>` (`packages/activerecord/lib/associations/singular-association.ts`)
is the type a controller declares for a record whose `K` readers it preloaded.
Both are exported type surface with no Rails counterpart, receipted
`CONVERGEABLE views-assert-singular-associations-loaded`.

A runtime raise in views was tried and dropped (trails#11265 review): TSE
templates are async, so `await record.assoc` in a view and framework code that
awaits readers mid-render (ActiveStorage `Attached::One#load`, autosave,
uniqueness) are legitimate.

## Acceptance criteria

- Either `includes` / `preload` / `eagerLoad` carry the loaded names in the
  relation's record type, so `Preloaded` is inferred and no controller casts
  (tried in trails#11265: 29 type errors through `QueryMethodsChain` and tests),
  or the operator rules both types PERMANENT and the receipts become
  `PERMANENT`.
