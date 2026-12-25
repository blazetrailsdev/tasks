---
title: "The Base bundle budget measures the static closure, not modules loaded on demand"
status: in-progress
updated: 2026-12-25
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11847
claim: "2026-12-25T10:14:41Z"
assignee: "base-bundle-budget-measures-static-closure"
blocked-by: null
closed-reason: null
---

## Context

`scripts/package-size/measure.ts:51` (`bundleBase`) bundles `import { Base } from
"@blazetrails/activerecord"` without `--splitting`. esbuild then inlines every `import()`
target, so the `bundle:Base` rows of `scripts/package-size/baseline.json` count modules
`Base` never loads:

- libxml2 and nokogiri, through `packages/activesupport/lib/xml-mini.ts:395-399`. These
  thunks port `cast_backend_name_to_module`, which requires a backend only when it is chosen
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/xml_mini.rb:201-205`), so the
  `import()` calls are right and stay.
- rack and msgpack, through `packages/activesupport/lib/namespaces.ts:24-28`.

Measured at 7a13a75aef with esbuild 0.28.2, as the gate builds it and as the chunks statically
reachable from the entry under `--splitting` (gzip summed per chunk):

| Shape                              | minified  | gzip      |
| ---------------------------------- | --------- | --------- |
| no `--splitting` (the gate)        | 5,064,162 | 1,448,520 |
| static closure under `--splitting` | 2,876,779 | 795,805   |

The static closure holds no libxml2, rack or msgpack module. The gate therefore spends its 1%
tolerance on growth in packages `Base` does not load, and a module moving from `import()` to a
static import, the regression the gate exists to catch, does not change the number at all.
RFC 0100 `measurements.md` already counts inputs by the static closure under `--splitting`;
the gate never adopted it. trails#11830 raised the gzip row by hand after `main` went red.

`scripts/package-size/bundle-smoke.ts` may use `bundleBase` too: check its callers first.

## Acceptance criteria

1. `bundle:Base` measures the output chunks statically reachable from the entry under
   `--splitting`, for both `minified` and `gzip`.
2. Both rows are lowered to the new measured numbers, with a `reason` naming the change of
   method. No other row changes and `TOLERANCE` stays 1%.
3. Making `packages/activesupport/lib/xml-mini.ts` import `./xml-mini/nokogiri.js` statically
   fails the gate. Check it locally, state it in the PR body and do not commit it.
4. A driver that becomes statically reachable still fails the build with
   `Could not resolve "pg"`, as the header of `measure.ts` says.
5. The header of `measure.ts` and `docs/parity-gates.md` § "Package size and boot graph"
   describe the new measurement.
