---
title: "crass-parser-and-css-parsing-tests-to-100"
status: in-progress
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 200
priority: 3
pr: trails#10908
claim: "2026-11-29T16:58:45Z"
assignee: "html-sanitizer-rails-api-test-names"
blocked-by: null
closed-reason: null
---

## Context

`parity:api --package crass` is 61/70: `vendor/crass/v1.0.6/lib/crass/parser.rb` is missing `consume_qualified_rule`, `consume_rules`, `create_selector`, `create_style_rule`, `parse_component_value`, `parse_declaration`, `parse_rule`, `parse_rules`, `parse_stylesheet`. `parity:test --package crass` is 10/15: `test/test_css_parsing_tests.rb` has 5 unported tests. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The nine `Crass::Parser` methods are ported in `packages/html-sanitizer/lib/crass/parser.ts`.
- [ ] The five remaining `test_css_parsing_tests.rb` tests are ported with Rails' names.
