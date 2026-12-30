---
title: "not-to-be-empty-passes-on-a-missing-value"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

`expect(x).not.toBeEmpty()` passes when `x` is `null`, `undefined` or anything else with no `empty?`. `toBeEmpty` (`packages/vitest-matchers/lib/index.ts:91-94`) returns `pass: false` for a receiver that does not respond to `isEmpty`, and vitest reads that as success on the negated form. `packages/vitest-matchers/test/index.test.ts:33-36` pins it for `null`, `0`, a plain class instance and a `Date`.

Minitest's `refute_empty` is `refute_predicate obj, :empty?` (`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:632-635`), which fails or raises on such a receiver, and RSpec's `not_to be_empty` fails on one too. A port asserting on a value that went missing therefore passes where the Ruby test fails.

On 2026-12-27 there were 64 `.not.toBeEmpty()` calls in 25 test files. `packages/omniauth-oauth2/test/omniauth/strategies/oauth2.test.ts` works around it by spreading the string (`[...value]`) in three assertions (trails#11947).

`to-be-empty-passes-on-an-async-is-empty` covers the same matcher on an async `isEmpty`, a separate defect.

## Acceptance criteria

- [ ] `.toBeEmpty()` and `.not.toBeEmpty()` both fail on a receiver that does not respond to `isEmpty`, `null` and `undefined` included, and the matcher's own tests assert that.
- [ ] Existing `.not.toBeEmpty()` callers are run, and any that passed on a missing value are fixed.
- [ ] The three `[...value]` spreads in `oauth2.test.ts` are removed.
