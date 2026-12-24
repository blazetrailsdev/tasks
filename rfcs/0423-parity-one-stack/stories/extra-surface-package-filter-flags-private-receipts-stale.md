---
title: "parity:api:extra --package reports valid private receipts in other packages as STALE"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra --package <pkg>` is step 4 of CLAUDE.md, "Before you
open the PR". It exits 1 on a clean tree and tells the reader to delete valid
receipts in packages they did not touch. Found on trails#11739:

- `pnpm parity:api:extra`: exit 0, no stale tag.
- `pnpm parity:api:extra --package activesupport`: exit 1, 45 STALE
  `@noRailsEquivalent` tags, none of them in activesupport.
- `pnpm parity:api:extra --package dalli`: exit 1, 39 STALE tags, none of them
  in dalli, and one of them in activesupport (`core-ext/object/json.ts`
  `rawJsonBignums`).

The cause is in `buildReport`,
`packages/parity/lib/api-compare/extra-surface.ts:3386-3392`. `privatesRead`,
the receipts the privates lane reads, is built with
`buildPrivatesReport(ruby, ts, { filterPkg: opts.filterPkg })`, so under
`--package` it holds that one package's receipts. `staleTagged` just below it
(`:3409-3418`) judges the tags of every scanned package against that set, so
each receipt on a private or file-local declaration of another package reads as
stale. The flagged tags are correct: for example `frame` and `Base#perform` in
`packages/dalli/lib/protocol/base.ts`, and `enumToA` in
`packages/ruby-compat/lib/enumerable.ts`.

`package-filter-hides-stale-tags` (trails#9110) made the stale check cover every
package under a filter, and `privates-surface-receipts-subtract` (trails#9719)
added `privatesRead`. The filter was left on the second.

## Acceptance criteria

- [ ] `privatesRead` is computed over every package whatever `--package` says,
      so the same tags are judged stale with and without the filter.
- [ ] `pnpm parity:api:extra --package activesupport` and `--package dalli` exit
      0 on a tree where the unfiltered command does.
- [ ] A test in `packages/parity/test/api-compare/extra-surface.test.ts` with two
      packages, one filtered and the other holding a receipted private
      declaration, fails before the fix. A tag neither lane reads, in the
      unfiltered package, is still reported.
- [ ] No `@noRailsEquivalent` receipt is deleted to make the command pass.
