---
title: "html-sanitizer-port-sanitizer-test-base-full-link"
status: in-progress
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 300
priority: 3
pr: trails#10908
claim: "2026-11-29T16:58:45Z"
assignee: "html-sanitizer-rails-api-test-names"
blocked-by: null
closed-reason: null
---

## Context

`parity:test --package rails-html-sanitizer` is 0/207: `vendor/rails-html-sanitizer/v1.6.2/test/sanitizer_test.rb` maps to `packages/html-sanitizer/test/sanitizer.test.ts`, which does not exist; trails' sanitizer tests live in invented files (`full-sanitizer.test.ts`, `link-sanitizer.test.ts`, `safe-list-sanitizer.test.ts`). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `BaseSanitizerTest`, `FullSanitizerTest` (HTML4 + HTML5) and `LinkSanitizerTest` (HTML4 + HTML5) — `sanitizer_test.rb:29-256` — are ported into `test/sanitizer.test.ts` with Rails' describe/test names, folding in the matching cases from `full-sanitizer.test.ts` / `link-sanitizer.test.ts` and deleting those files.
- [ ] HTML4 cases that need an HTML4 parser are skipped with a reason naming the blocker, not omitted.
