---
title: "Port Error#to_markdown and its tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §6 and open question 4.
`vendor/solid_errors/v0.9.1/app/models/solid_errors/error.rb:59-92`.

The method builds a String with `<<`: a heading with the exception class, a
severity and source line, the message; then, for the newest occurrence
(`occurrences.order(created_at: :desc).first`), a `### Backtrace` section
(each line's `to_s` when it parsed, else its `unparsed_line`), a
`### Source Context` section for application lines (a `#### <line>` heading,
a fenced block opened with a `ruby` info string, one `"#{n}: #{code.chomp}"`
row per source line), and a `### Request Context` list of `- key: value`
when the occurrence's context is present.

Test: `vendor/solid_errors/v0.9.1/test/models/solid_errors/error_to_markdown_test.rb`
(5): "includes exception class and message", "includes backtrace when
occurrence exists", "includes source context for application lines",
"includes request context when present", "handles error with no occurrences".

## Acceptance criteria

- [ ] `toMarkdown()` is async (it queries) and builds the string by
      concatenation in the gem's order; `md << x` is `md += x`.
- [ ] The early return when there is no occurrence answers the three header
      lines only.
- [ ] `line.filtered_method ? line.to_s : line.unparsed_line` uses Ruby
      truthiness: an empty-string method is truthy.
- [ ] The source block's info string is the one open question 4 settles on.
      If it changes from `ruby`, the change is one token with a receipt at
      the call site, and the PR body cites the ruling.
- [ ] `code.chomp` removes one trailing line terminator, `\n`, `\r\n` or
      `\r`, and nothing else.
- [ ] `occurrence.context.present?` is ActiveSupport's: an empty object is
      not present, and each pair renders with Ruby's `to_s` of the value (a
      nested object renders as `rbInspect` would for a Hash; pin it in a
      test).
- [ ] `test/models/solid-errors/error-to-markdown.test.ts` ports the 5 tests
      under their names. The third rewrites an occurrence's backtrace to
      point at the dummy app's routes file and the line holding
      `mount SolidErrors::Engine`; it reads that line number from the dummy's
      `config/routes.ts` at run time, as the Ruby test does, so it lands
      after the mount line exists. If this story is claimed first, the test
      targets another stable line of the dummy app and the PR says which.
- [ ] `test/models/solid-errors/error-to-markdown.test.ts` asserts
      `"#{line}:   mount SolidErrors::Engine"` against the trails source
      text: the three spaces are the file's indentation, so the dummy's
      routes file keeps a two-space-indented `mount` line.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/models/solid-errors/error-to-markdown.test.ts
pnpm parity:changed
```
