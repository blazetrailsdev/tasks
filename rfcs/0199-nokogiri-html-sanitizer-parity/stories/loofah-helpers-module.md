---
title: "loofah-helpers-module"
status: claimed
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 120
priority: 4
pr: null
claim: "2026-11-29T16:58:45Z"
assignee: "html-sanitizer-rails-api-test-names"
blocked-by: null
closed-reason: null
---

## Context

`vendor/loofah/v2.24.0/lib/loofah/helpers.rb` is 0/9 on `parity:api --package loofah`: `Loofah::Helpers.sanitize`, `sanitize_css`, `strip_tags`, `remove_extraneous_whitespace`, and `Helpers::ActionView` (`sanitize`, `sanitize_css`, `full_sanitizer`, `safe_list_sanitizer`, `white_list_sanitizer`). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `packages/html-sanitizer/lib/loofah/helpers.ts` ports both modules over the existing Loofah scrubbers.
