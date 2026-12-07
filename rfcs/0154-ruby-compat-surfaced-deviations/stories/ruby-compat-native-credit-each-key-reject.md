---
title: "Credit Hash#each_key / Hash#reject native forms, then sweep eachKey on plain objects"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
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
