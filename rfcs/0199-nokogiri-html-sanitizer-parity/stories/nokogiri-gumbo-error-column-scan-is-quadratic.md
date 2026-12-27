---
title: "Gumbo error column lookup rescans the input for every error"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#11907
claim: "2026-12-26T22:58:34Z"
assignee: "nokogiri-document-finalizer-frees-pinned-nodes"
blocked-by: null
closed-reason: null
---

## Context

`GumboParser#addError` (`packages/nokogiri/lib/gumbo.ts`) finds the start of an error's line with `Math.max(input.lastIndexOf("\n", offset - 1), input.lastIndexOf("\r", offset - 1))`. When the input has no `\r`, the second search runs back to the start of the input for every error, so the cost is quadratic. Measured with `max_errors: -1` on `</x>\n` repeated: 10,000 errors take 386ms, 20,000 take 1,013ms and 40,000 take 3,253ms. With `\r\n` endings 40,000 take 552ms. The default, `max_errors: 0`, records nothing and is not affected.

Gumbo carries the line and column on its iterator (`update_position`, `vendor/nokogiri/v1.19.7/gumbo-parser/src/utf8.c`), so its cost per error does not depend on the offset. trails#11863 made the line number incremental (`lineAt`) and left the column.

## Acceptance criteria

- [ ] Finding an error's column costs no more than the length of its line, for `\n`, `\r` and `\r\n` input.
- [ ] Doubling the error count about doubles the time for the input above.
- [ ] `packages/nokogiri/test/html5/gumbo-errors.trails.test.ts` passes unchanged.
