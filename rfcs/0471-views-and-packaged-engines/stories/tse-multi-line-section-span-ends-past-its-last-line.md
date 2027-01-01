---
title: "A multi-line layout section's error span ends one column late"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12179
claim: "2027-01-01T19:21:42Z"
assignee: "tse-line-comment-at-the-end-of-an-output-tag-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12170, which fixed the same overrun for a section on one line.

An error that spans a layout `yield`'s whole call ends one column late when the section has no parentheses, covers several lines, and is rewritten on its last line. For `<%= yield\n contentFor("x") + nope %>` the span ends at 1:24 (0-based), on the space after `nope`; 1:23 is right. `yield\n nope + yield("b")` and `yield "a" +\n yield("b")` do the same. The start of the span, and `nope` itself, map correctly.

`lineMappings` in `packages/trails-tsc/lib/plugins/tse.ts` cuts the emitted `)` of `context.yield(...)` only when the section is on one line (`isOneLine`). The later lines go through `insertionRuns(srcLines[i], genLines[i])`, whose `genLines` still ends with that `)`.

Rails maps an error's columns through the tag's tokens (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:43-63`, `translate_location`, with `find_offset`), so a span never covers text the author did not write.

## Acceptance criteria

- A span over the whole `context.yield(...)` call ends at the end of the section in the three tags above.
- The span of a section in parentheses, on one line or several, is unchanged.
- The cases are in `packages/trails-tsc/test/plugins/tse.test.ts` and fail on `main`.
