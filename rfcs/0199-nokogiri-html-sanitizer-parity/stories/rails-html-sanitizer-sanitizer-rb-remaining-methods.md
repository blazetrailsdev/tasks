---
title: "rails-html-sanitizer-sanitizer-rb-remaining-methods"
status: in-progress
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 80
priority: 3
pr: trails#10908
claim: "2026-11-29T16:58:45Z"
assignee: "html-sanitizer-rails-api-test-names"
blocked-by: null
closed-reason: null
---

## Context

`parity:api --package rails-html-sanitizer` is 30/36. `lib/rails/html/sanitizer.rb` is missing `remove_xpaths`, `properly_encode` (`Concern::Parser`/`SafeList` helpers) and the `Rails::HTML::Sanitizer.full_sanitizer` / `link_sanitizer` / `safe_list_sanitizer` / `white_list_sanitizer` singleton readers. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The six methods are ported at their Ruby owners in `packages/html-sanitizer/lib/sanitizer.ts`.
