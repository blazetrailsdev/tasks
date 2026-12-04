---
title: "Preflight test: every ruby-compat parity row with a native form has a native-form credit"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11080
claim: "2026-12-04T01:46:35Z"
assignee: "core-classes-seat-themselves-on-top-level"
blocked-by: null
closed-reason: null
---

## Context

Pass 2 of audit `ruby-compat-native-forms` found parity rows that demand a ruby-compat helper on a native receiver, even though `ruby-compat-native-required` requires (or would require) the native form there. The two mechanisms disagree. `Hash#each_key` → `eachKey`, `Hash#reject` → `reject`, `Hash#slice` → `slice` and `Kernel#Array` → `rbFArray` (`packages/parity/lib/ruby-compat.ts`) have no entry in `NATIVE_FORM_ANALOGUES` / `TYPED_NATIVE_FORM` (`packages/parity/lib/api-compare/enumerable-idioms.ts`). `Symbol#to_s` → `symbolToS` is dead: `to_s` is in `NO_JS_CALL_FORM`. Finding these took a hand-written cross-join of the tables.

## Acceptance criteria

- Add a Preflight unit test that cross-joins `RUBY_COMPAT_EXPORTS` and `RECEIVER_KEYED_RUBY_COMPAT_EXPORTS` with the native-required rows, both enforced and `candidates` (story `parity-ruby-compat-native-report`, if it has landed). Every helper with a native row must have a `NATIVE_FORM_ANALOGUES` / `TYPED_NATIVE_FORM` / `JS_ENUMERABLE_ALIASES` credit, or a naming-convention credit, for its Ruby call. Otherwise the test reds and names the row and the missing credit.
- The test also reds on a row whose Ruby name is in `NO_JS_CALL_FORM`, since that row can never fire.
- Any existing violations go in an only-shrink list inside the test, each pointing at the story that converges it (`ruby-compat-native-credits-and-sweep`, `ruby-compat-native-required-literal-key`, `ruby-compat-native-credit-each-key-reject`, `ruby-compat-native-identity-sweep`).
