---
title: "Credit flat / Map.groupBy / forEach / []= native forms, then sweep isEmpty, flatten, groupBy and siblings"
status: draft
updated: 2026-12-07
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages: ["activemodel", "activerecord", "mail", "parity", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From audit `ruby-compat-native-forms` (trailmap, 2026-12-03). These helpers have an identical native form on receivers the rule proves native, but several of those native forms have no parity credit. Converting a port without one creates new missing-call rows.

| helper                                      | native sites         | native form                                                                                                               |
| ------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `isEmpty`                                   | 42 (activerecord 29) | `x.length === 0` / `Object.keys(h).length === 0`                                                                          |
| `flatten` (`lib/array.ts:1324`)             | 37 (mail 10, rake 7) | `xs.flat(Infinity)`; elements limited to plain values (a recursive array raises, a `to_ary` element is flattened by Ruby) |
| `rbEqual` (string or number first argument) | 22                   | `a === b`; check the second argument at each site                                                                         |
| `groupBy`                                   | 20 (activerecord 12) | `Map.groupBy(xs, fn)` (not `Object.groupBy`, which turns keys into strings)                                               |
| `hashAset`                                  | 12 (activemodel 5)   | `h[k] = v`                                                                                                                |
| `rbFArray`                                  | 9                    | `xs`                                                                                                                      |
| `eachWithIndex` (value unused)              | 8 (activerecord)     | `forEach((x, i) => …)`                                                                                                    |
| `rbPlus`                                    | 6                    | `a + b`                                                                                                                   |
| `toF` / `toA`                               | 4 / 3                | identity                                                                                                                  |

Missing credits in `packages/parity/lib/api-compare/enumerable-idioms.ts` (`NATIVE_FORM_ANALOGUES` / `TYPED_NATIVE_FORM`): `Hash#[]=`; `Array#flatten` → `.flat`, which has only a name alias in `JS_ENUMERABLE_ALIASES`; `Enumerable#group_by` → `Map.groupBy`; `each_with_index` → `forEach`; `Kernel#Array` on a proven array. `Kernel#Array` → `rbFArray` is an unconditional row in `RUBY_COMPAT_EXPORTS` (`packages/parity/lib/ruby-compat.ts`). `ENUMERABLE_FREE_FUNCTIONS["Enumerable#group_by"]` (call-args gate) must also accept the `Map.groupBy(xs, fn)` argument shape.

## Acceptance criteria

- Add the parity credits above, each admitted only on a proven receiver.
- Add each helper in the table to `ruby-compat-native-required.json`, with `kinds` / `elements` narrowed as noted, and convert every reported site.
- No new rows in `parity:api:calls`, `:calls:args` or the ruby-compat gate. `pnpm parity:changed` is green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

None of the helpers in the table is in the enforced list yet. The site counts are from 2026-12-03, so count again first. `eslint/ruby-compat-native-required.json` is generated now: put `enforced` on the helper's `@nativeForm` tag in ruby-compat and run `pnpm parity:ruby-compat:native-forms`, instead of editing the JSON.
