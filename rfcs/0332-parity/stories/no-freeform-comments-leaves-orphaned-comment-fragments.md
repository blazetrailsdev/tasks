---
title: "no-freeform-comments keeps any comment that starts with the word exported"
status: draft
updated: 2026-09-03
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The package sweep (#7461, story
`enroll-remaining-packages-in-no-freeform-comments`) found two shapes
`blazetrails/no-freeform-comments` does not delete, both of which leave the
file worse than either keeping or deleting the whole comment. Neither is
reported by the rule, so `pnpm lint` is green with the fragment in place and
the next sweeper inherits it.

**1. A `//` run loses its neighbours and keeps its middle line.**
On the pre-sweep tree,
`packages/actionpack/lib/abstract-controller/trailties/routes-helpers.ts`
was a three-line run:

```ts
// Rails-name alias: `AbstractController::Railties::RoutesHelpers.with(...)`.
// Exported under the bare name so `parity:api` matches; the descriptive
// `withRoutesHelpers` remains the recommended import for consumers.
export { withRoutesHelpers as with };
```

`--fix` deleted lines 126 and 128 and kept 127, leaving a dangling half
sentence ending in "the descriptive". #7461 removed it by hand.
`DIRECTIVE_RE` (`packages/parity/eslint/no-freeform-comments.mjs:87`) is the cause: it reads any comment that
starts with the word `exported`, in any case, as ESLint's `/* exported */` directive. The middle line starts
with "Exported", so it splits the run and is kept.

**2. A trailing `//` that starts with `exported` is kept.**
`packages/activerecord-cli/lib/generate-manifest.ts:21` survived the sweep
untouched:

```ts
isDefault: boolean; // exported as `export default class` vs a named export
```

This is the same cause. A trailing `//` with any other text is reported and deleted. #7461 removed this one
by hand.

Both were found by reading the sweep diff, which is the only reason they are
known — the rule reports neither.

## Acceptance criteria

- [ ] `exported` counts as a directive only in a block comment, the one form ESLint reads. The run above is
      deleted whole. Regression test in `packages/parity/eslint/no-freeform-comments.test.mjs` built from the
      `routes-helpers.ts` shape above.
- [ ] The trailing `// exported as …` comment is reported and deleted, with a test for the kept-directive case
      (`x; // eslint-disable-line`) alongside it.
- [ ] The repo is swept for both shapes under the enrolled trees; `pnpm lint`
      clean afterwards with no new exclusion row.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. Both shapes still reproduce with the rule run on them.
