---
title: "html-sanitizer-port-sanitizer-test-safe-list"
status: in-progress
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: ["html-sanitizer-port-sanitizer-test-base-full-link"]
deps-rfc: []
est-loc: 600
priority: 4
pr: trails#10978
claim: "2026-12-01T18:56:39Z"
assignee: "html-sanitizer-port-sanitizer-test-safe-list"
blocked-by: null
closed-reason: null
---

## Context

`SafeListSanitizerTest` (`vendor/rails-html-sanitizer/v1.6.2/test/sanitizer_test.rb:257-1210`, included into `HTML4SafeListSanitizerTest` and `HTML5SafeListSanitizerTest`) is the bulk of rails-html-sanitizer's 207 unmatched tests. trails' `test/safe-list-sanitizer.test.ts` holds ~37 hand-written cases under invented names. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The `SafeListSanitizerTest` module is ported into `test/sanitizer.test.ts` for both HTML4 and HTML5 classes, Rails names, folding in and deleting `safe-list-sanitizer.test.ts`.
- [ ] HTML4 cases needing an HTML4 parser are skipped with a reason, not omitted.
