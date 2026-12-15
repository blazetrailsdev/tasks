---
title: "lexxy-system-test-matcher-helper-needs-operator-ruling"
status: in-progress
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11453
claim: "2026-12-15T02:46:14Z"
assignee: "campfire-upload-needs-sec-fetch-site-forgery-protection"
blocked-by: null
closed-reason: null
---

## Context

`packages/actionpack/CLAUDE.md` § "System testing runs on Vitest" says "No finder, matcher or action DSL is ported from the library Rails includes." trails#11266 added `packages/lexxy/test/test-helpers/vitest-helper.ts`: `assertSelector`, `assertNoSelector`, `assertCss`, `assertNoCss`, `assertText`, `assertButton`, `assertNoButton` over a Playwright page or locator or a Nokogiri fragment. The lexxy gem's system tests call those matchers directly (`vendor/lexxy/v0.9.24/test/system/*.rb`, `test/test_helpers/editor_helper.rb:39-66,97-102`), and the direct Vitest spelling (`expect.poll(count).toBe(n)`) reads as assertion kind `equal` and reds the assertion-kind ratchet against the gem's unmapped `assert_selector`. The PR's reviewer raised the conflict with the ruling and left it to the operator; it merged undecided.

Ruled by the operator on 2026-12-14: not allowed, rewrite the call sites. trails#11441 left the rewrite out because it would have passed the 1,000-line ceiling; about 75 call sites in 13 files change.

Points to keep in the rewrite: the helpers count visible elements only, wait 2 seconds by default (5 where a call passes `wait: 5`), and answer a Nokogiri fragment without waiting.

## Acceptance criteria

- Each call site in `packages/lexxy/test/system/**` and `test-helpers/editor-helper.ts` is written with Playwright / Vitest `expect`, `vitest-helper.ts` is deleted, and the assertion-kind differences are receipted in `packages/lexxy/parity/assertion-receipts.ts`; `pnpm parity:test --package lexxy --assertions` stays at 74/74 with no unreceipted mismatch.
