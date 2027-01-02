---
title: "trails-tsc maps columns past the forEach queue rewrite"
status: in-progress
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages:
  - "trails-tsc"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12208
claim: "2027-01-02T03:31:25Z"
assignee: "tse-foreach-rewrite-column-mapping"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/lib/plugins/tse.ts` `insertionRuns` assumes the TSE compiler inserts only the words `await` and `async`, each with a trailing space into a code tag. The forEach rewrite in `packages/tse-compiler/lib/emit-js.ts` (`isLoneForEachStatement` arm of `trackFunctions`, from trails#11306) also inserts the prefix `{ let _tseQ0;` with its trailing space. So for `<% xs.forEach((x) => { %>`, the `xs` at generated column 22 maps to source column 17 instead of 3. Main is off too, through `lineMappings`. Found in the trails#11311 review (finding 25).

## Acceptance criteria

- Every inserted run, including the forEach queue prefix and its closing `})(); }); await _tseQ0; }`, is skipped when mapping columns. Best done by having the compiler record each insertion instead of re-deriving it from text.
- A test in `packages/trails-tsc/test/plugins/tse.test.ts` maps `xs` in `<% xs.forEach((x) => { %>` to its source column.
