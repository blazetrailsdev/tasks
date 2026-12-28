---
title: "TSE compiler errors carry the tag's source line"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["tse-compiler"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "tse-compiler-errors-carry-source-position"
blocked-by: null
closed-reason: null
---

## Context

trails#11022 marks a `.tse` view's syntax error on its own line in the
website playground (`packages/browser-runtime/lib/template-problems.ts`,
`templateProblems`). Errors TypeScript reports are mapped back through the
virtualizer's line mappings. Errors the TSE compiler raises itself carry no
position, so `templateProblems` places them at line 1, column 1:

- `packages/tse-compiler/lib/emit-js.ts:281-285` throws a plain `Error`,
  "TSE: N block-expr tag(s) were never closed — missing <% } %> or <% }) %>",
  after the node loop, though each opening node has `srcLine` / `srcCol`.
- `packages/tse-compiler/lib/parser.ts:47` throws `TseSyntaxError` for an
  unknown `<%! ... !%>` directive, with the token's `srcLine` in hand.
- `packages/tse-compiler/lib/parse-locals.ts:65-116` throws
  `LocalsSignatureError` with no position.

Under Ruby the same mistakes surface as a `SyntaxError` naming a line, which
`ActionView::Template::Error` turns into "where line #N raised"
(`vendor/rails/v8.0.5.2/actionview/lib/action_view/template/error.rb:256-274`,
`SyntaxErrorInTemplate`).

## Acceptance criteria

- The never-closed block-expr error names the line (and column) of the
  outermost tag left open; the unknown-directive error names its tag's line.
  The position is a field on the error, not only text in the message.
- `templateProblems` reads that position, so the playground marks the opening
  tag's line, and `trails-tsc build-views` output names the line too.
- `packages/website/playground/test/template-problems.test.ts`'s "reports an
  error the TSE parser raises on the first line" case is updated to the real
  line, and tse-compiler has a test per error.
