---
title: "nokogiri-gumbo-caret-diagnostic-messages"
status: draft
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`add_errors` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:316-319`) builds each `SyntaxError`'s message with `gumbo_caret_diagnostic_to_string` (the source line plus a caret under the error column). `Gumbo.parse` and `Gumbo.fragment` (`packages/nokogiri/lib/gumbo.ts`) use parse5's bare `err.code` as the message, because parse5 has no caret diagnostic.

## Acceptance criteria

- [ ] `Gumbo.parse` / `Gumbo.fragment` errors carry gumbo's caret-diagnostic message, built from the input and the parse5 error position.
- [ ] The `@missingRailsCall gumbo_caret_diagnostic_to_string` receipts in `gumbo.ts` are removed.
