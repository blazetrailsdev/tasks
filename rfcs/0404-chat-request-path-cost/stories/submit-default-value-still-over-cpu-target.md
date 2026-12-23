---
title: "submit-default-value-still-over-cpu-target"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11752
claim: "2026-12-23T12:34:02Z"
assignee: "masked-csrf-token-unattributed-cost"
blocked-by: null
closed-reason: null
---

## Context

trails#11725 closed `button-default-label-translation-cost` with its 2.5% target missed. `FormBuilder#submitDefaultValue` (`packages/actionview/lib/helpers/form-helper.ts:953`; Rails `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb:2681`) was 4.6% of busy CPU in the chat profile. It is 1.12x faster on `scripts/bench/actionview-form-helpers.mts`, which works out to about 4.1%. That share is an estimate from the micro-benchmark: `PASS=cpu` was not run, because k6 was not installed. The 2.1 to 2.2% given there for `tagOptions` (`packages/actionview/lib/helpers/tag-helper.ts`) is an estimate too.

One label with no translation defined builds 3 `MissingTranslation`s and makes 4 throws, as Rails does. In a profile of the method alone, building the error was about 20% and unwinding about 14%. Stack capture was 0, since trails#11589 had already removed it. The rest is spread over:

- the option copies in `Base#translate` and `#default` (`packages/i18n/lib/backend/base.ts:304`, `:384`, `:406`; gem `vendor/i18n/v1.14.8/lib/i18n/backend/base.rb`)
- `Fallbacks#translate` and `extractNonSymbolDefaultBang` (`packages/i18n/lib/backend/fallbacks.ts`; gem `vendor/i18n/v1.14.8/lib/i18n/backend/fallbacks.rb:41`)
- `humanize` (`packages/activesupport/lib/inflector.ts`; Rails `vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb:138`)

Two shortcuts were tried in trails#11725 and dropped. Do not bring them back as they were:

- A `humanize` memo checked against every human rule and acronym was 9.4x faster with no acronyms, but 0.89x with 100 and 0.28x with 300.
- Skipping the flatten of an already flat `:default` list saved about 0.4 µs a call and put `@blazetrails/i18n` over its size budget (`scripts/package-size/baseline.json`). The package has about 400 bytes left under that limit.

## Acceptance criteria

- [ ] `scripts/bench/chat/run.sh` with `PASS=cpu` is run on a main that has trails#11725, and the measured shares of `submitDefaultValue` and `tagOptions` are quoted
- [ ] `submitDefaultValue` is under 2.5% of busy CPU, or the profile shows that what is left is work Rails also does, named by function
- [ ] Any speedup is quoted from `scripts/bench/actionview-form-helpers.mts` against a built checkout of the base
- [ ] Behavior and the Rails method bodies are unchanged, and any fast path carries its `@perf` receipt
- [ ] `pnpm tsx scripts/package-size/measure.ts` passes without raising the i18n rows
