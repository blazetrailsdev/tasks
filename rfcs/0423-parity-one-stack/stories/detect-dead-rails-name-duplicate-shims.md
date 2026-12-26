---
title: "Detect dead Rails-name duplicate shims that satisfy the matcher with no callers"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
packages: [scripts]
cluster: null
deps:
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 250
priority: 6
pr: trails#11887
claim: "2026-12-26T13:14:38Z"
assignee: "parity-stats-api-misplaced-new-format"
blocked-by: null
closed-reason: null
---

## Context

> Re-homed from RFC 0072 (api-compare parity burndown), which was pruned to
> ActiveRecord-scoped work. This story changes `scripts/api-compare/` tooling,
> not a package, so it belongs with the fidelity-verification tooling.

Found in #5343 (`extra-surface-schema-cache-and-pool-sync-api`,
2026-07-26). Three separate instances, in only two files, of the same
defect: a **module-level function carrying a Rails method's name, called by
nothing**, while the live code did the same work by another route. Each one
satisfied `parity:api`'s name match, so the parity number was green while
no ported body actually made the call.

| Rails method                                                 | dead shim                                               | what the live code did                                         |
| ------------------------------------------------------------ | ------------------------------------------------------- | -------------------------------------------------------------- |
| `SchemaCache#ignored_table?` (`schema_cache.rb:436`)         | `isIgnoredTable()`                                      | 6 sites called `isSchemaCacheIgnoredTable` from `ar-config.ts` |
| `ConnectionPool#connection_lease` (`connection_pool.rb:711`) | `connectionLease(pool)`, body `pool._connectionLease()` | 9 sites called `this._connectionLease()`                       |
| `SchemaReflection#empty_cache` (`schema_cache.rb:100`)       | exported `emptyCache()`                                 | 4 fallbacks inlined `new SchemaCache()`                        |

All three were fixed by porting Rails' actual shape (a private method on
the class) and re-pointing the call sites; each stayed `private`, so match
counts held at 37/37 and 70/70 while 7 wide-ratchet entries converged.

Three in two files suggests this is systemic, not local. The shape is
mechanically detectable: a function whose name matches a Rails method,
declared in the Rails-layout file, with **no callers in its own file**.

Note the interaction with
[[wide-call-analyzer-normalize-rails-private-underscore-prefix]]: the
`connection_lease` shim existed _because_ the live method was `_`-prefixed
and so never matched as a callee. Fixing the analyzer may remove the
incentive for this shape, and should probably land first.

## Acceptance criteria

- Add a detector (script or api-compare lint) for: TS function/method whose
  name matches a Rails method in the file's Rails counterpart, with zero
  call sites in the repo outside its own declaration.
- Run it across `activerecord` and inventory the hits. Report the count
  before fixing — that number is the finding.
- For each hit, in this PR if it fits and otherwise in a story per package, decide: port Rails' real shape and re-point callers (as
  #5343 did), or delete if a faithful port already exists elsewhere.
- Per [[project_dead_extra_surface_duplicates_encode_correct_rule]], check
  each dead copy for a rule the live path lost before deleting it; if a
  test imports the shim directly, re-point the test at the live path rather
  than dropping the assertion.
- Method match counts must not regress; wide-ratchet baseline should shrink.

## Re-verified 2026-08-17 (ready sweep)

Citations spot-checked against the current tree and still resolve; no path or
mechanism in this body has been retired. Carried forward unchanged.

General note from the sweep, applies to every `scripts/api-compare/` story: RFC 0092
moved `conventions.ts`, `types.ts`, `shared-cache.ts` and `write-json-manifest.ts`
to `scripts/parity/`, and RFC 0084 folded `call-mismatches-wide-exclude/` and
`lint-call-mismatches-wide.ts` into the single `call-mismatches-exclude/` tree.
Re-check any such reference before starting.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count on `main` first and put it in the PR body.
- The check is one more entry in the `GATES` table of `packages/parity/lib/comparison.ts`, with a per-package
  count that only shrinks and is never reseeded. This story ships the detector, the inventory and the mark.
  Fixing the hits is port work: file it per package, unless it fits the PR.
- **Stats database.** The count reaches it only as a new key under `marks` in `package-summary.json`. The
  gate prints no line in the shape of a compare summary, and its CI command is classified as no compare
  step. This story waits for `stats-feed-pinned-to-the-parsers-trailmap-runs`, which tests that.
- Paths under `scripts/api-compare/` are now under `packages/parity/lib/api-compare/`.
