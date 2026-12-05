---
title: "nokogiri: gumbo errors carry caret-diagnostic messages"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11168
claim: "2026-12-05T21:24:20Z"
assignee: "nokogiri-document-collect-namespaces"
blocked-by: null
closed-reason: null
---

## Context

`add_errors` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:316-319`) builds each `SyntaxError`'s message with `gumbo_caret_diagnostic_to_string` (the source line plus a caret under the error column). `Gumbo.parse` and `Gumbo.fragment` (`packages/nokogiri/lib/gumbo.ts`) use parse5's bare `err.code` as the message, because parse5 has no caret diagnostic.

## Acceptance criteria

- [ ] `Gumbo.parse` / `Gumbo.fragment` errors carry gumbo's caret-diagnostic message, built from the input and the parse5 error position.
- [ ] The `@missingRailsCall gumbo_caret_diagnostic_to_string` receipts in `gumbo.ts` are removed.
