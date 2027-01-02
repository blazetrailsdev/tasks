---
title: "Credit Hash#each_key / Hash#reject native forms, then sweep eachKey on plain objects"
status: ready
updated: 2027-01-01
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages: ["parity", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From audit `ruby-compat-native-forms`, pass 2 (trailmap, 2026-12-03). Two rows of `RECEIVER_KEYED_RUBY_COMPAT_EXPORTS` (`packages/parity/lib/ruby-compat.ts`) have no native-form credit, so the reverse ruby-compat gate demands the helper even on a plain object:

- `Hash#each_key` → `eachKey`. Native form: `for (const k of Object.keys(h))`.
- `Hash#reject` → `reject`. It has only the `filter` alias in `JS_ENUMERABLE_ALIASES` (`packages/parity/lib/api-compare/enumerable-idioms.ts`), which an `Object.entries(h).filter(...)` body does not produce as a call. Native form: `Object.fromEntries(Object.entries(h).filter(([k, v]) => !p(k, v)))`, valid only where the block result cannot be `0` / `""` (Ruby truthiness).

All the other rows either have a credit (`in`, `delete`, `assign`, `spread`, `entries`, `fetch`, `except`, `transformValues`, `dup`, `union`, `test` / `has` aliases) or have no native form with the same semantics. `Hash#slice` and `Kernel#Array` are in `ruby-compat-native-required-literal-key` and `ruby-compat-native-credits-and-sweep`.

## Acceptance criteria

- Add `NATIVE_FORM_ANALOGUES` / `TYPED_NATIVE_FORM` entries crediting `each_key` (a `for…of` over `Object.keys` of a checker-proven plain object) and `reject` (`Object.fromEntries` over a negated filter of `Object.entries` of a proven plain object). Add extractor marks for both and tests in the enumerable-idioms / compare tests.
- Add `eachKey` to `eslint/ruby-compat-native-required.json` (`void: true`, `kinds: ["object"]`, `maxArgs: 2`) and convert every reported site.
- No new rows in `parity:api:calls` / `:calls:args` / the ruby-compat gate. `pnpm parity:changed` is green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

Neither helper is in the enforced list, and both are tagged `@nativeForm none`. `each_key` is already lowered to a loop in `SKELETON_IDIOM_LOWERINGS`; the call credit is what is missing. `eslint/ruby-compat-native-required.json` is generated now: put `enforced` on the helper's `@nativeForm` tag in ruby-compat and run `pnpm parity:ruby-compat:native-forms`, instead of editing the JSON.
