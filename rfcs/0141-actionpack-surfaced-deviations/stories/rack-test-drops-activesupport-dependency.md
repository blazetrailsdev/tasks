---
title: "rack-test-drops-activesupport-dependency"
status: in-progress
updated: 2026-12-08
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11279
claim: "2026-12-08T22:04:47Z"
assignee: "rack-test-drops-activesupport-dependency"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/rack-test` declares `@blazetrails/activesupport` as a runtime
dependency, but the rack-test gem depends on nothing except `rack`
(`vendor/rack-test/v2.2.0/rack-test.gemspec:28`) and Ruby's stdlib.
RFC 0137's README ("Dependencies: rack, ruby-compat and (for now)
activesupport") called this edge "inherited debt", there only for `Tempfile`.
`Tempfile` has since moved to `@blazetrails/ruby-compat/tempfile`, and
`packages/rack-test/lib/uploaded-file.ts` already imports it from there. Three
imports keep the edge:

- `packages/rack-test/lib/utils.ts:1`: `defineModule, include, isPlainObject`
- `packages/rack-test/lib/methods.ts:1`: `defineModule`
- `packages/rack-test/lib/test.ts:1`: `isPlainObject, type Included`

`defineModule`, `include` and `Included` are ruby-compat's
(`packages/ruby-compat/lib/include.ts`); activesupport only re-exports them.
`isPlainObject` (`packages/activesupport/lib/hash-utils.ts:419`) stands in for
Ruby's `is_a?(Hash)` / `when Hash`
(`vendor/rack-test/v2.2.0/lib/rack/test/utils.rb:22,35,42,71,81,102`,
`lib/rack/test.rb:314`). `@blazetrails/rack` spells the same check as
ruby-compat's `isPlainHash(x) || x instanceof Hash`
(`packages/rack/lib/response.ts:264`, `packages/rack/lib/headers.ts:95`),
which also accepts a ruby-compat `Hash`, as Ruby's `is_a?(Hash)` does.

The edge also blocks folding rack-test into `@blazetrails/rack`:
`activesupport` lists `@blazetrails/rack` as a peer and dev dependency, so the
two packages would depend on each other.

## Acceptance criteria

- `packages/rack-test/lib/**` imports nothing from `@blazetrails/activesupport`.
  `defineModule` / `include` / `Included` come from
  `@blazetrails/ruby-compat/include`.
- Each `is_a?(Hash)` / `when Hash` site cited above is written
  `isPlainHash(x) || x instanceof Hash` (ruby-compat), as in `@blazetrails/rack`.
- `@blazetrails/activesupport` is removed from `dependencies` in
  `packages/rack-test/package.json` and from tsconfig references. If tests
  still import activesupport testing helpers
  (`test/cookie-jar.test.ts`, `test/uploaded-file.trails.test.ts`), it stays
  in `devDependencies` only.
- `pnpm parity:changed` is clean for rack-test.
