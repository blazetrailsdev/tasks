---
title: "loofah-helpers-module"
status: in-progress
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 120
priority: 4
pr: trails#10978
claim: "2026-12-01T18:56:39Z"
assignee: "html-sanitizer-port-sanitizer-test-safe-list"
blocked-by: null
closed-reason: null
---

## Context

`vendor/loofah/v2.24.0/lib/loofah/helpers.rb` is 0/9 on `parity:api --package loofah`: `Loofah::Helpers.sanitize`, `sanitize_css`, `strip_tags`, `remove_extraneous_whitespace`, and `Helpers::ActionView` (`sanitize`, `sanitize_css`, `full_sanitizer`, `safe_list_sanitizer`, `white_list_sanitizer`). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `packages/html-sanitizer/lib/loofah/helpers.ts` ports both modules over the existing Loofah scrubbers.
