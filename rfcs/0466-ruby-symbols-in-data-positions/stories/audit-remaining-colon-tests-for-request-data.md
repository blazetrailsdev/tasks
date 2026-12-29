---
title: "Audit the remaining colon tests for values a request can reach"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: close
packages: ["activerecord", "activemodel", "actionpack", "actionview"]
deps: ["data-symbol-rule-in-claude-md"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12000
claim: "2026-12-28T16:07:25Z"
assignee: "audit-remaining-colon-tests-for-request-data"
blocked-by: null
closed-reason: null
---

## Context

About 273 lines in shipped code test for or strip a leading colon. The RFC sorted them by file: 99
in 44 files handle runtime data. The rest were called code-only without reading each body, and some of
them can receive user input:

- `order(params.get("sort"))`: `disallowRawSqlBang` skips a `:`-prefixed string
  (`packages/activerecord/lib/sanitization.ts:27`), as Rails does for a Symbol (`sanitization.rb:188`). The
  text is then handled as a column name (`relation/query-methods.ts:1544`). It was not tested whether that is
  always quoted.
- `errors.add("base", message)` with text from an API (`packages/activemodel/lib/errors.ts:201,213`,
  `error.ts:238`).
- `render({ contentType })`, `sendData({ type })` and `status` from a parameter.

## Acceptance criteria

- [ ] Every one of the 273 lines is listed as code-only, or as data with a story.
- [ ] `order`, `reorder`, `pluck` and `select` are tested with text that starts with a colon and holds quote characters, on each adapter's quoting, and the result is stated.
- [ ] Each fault found is filed as its own story in this RFC with its Rails `file:line`.
- [ ] Each story filed is added with `tasks set-deps --add` to `lint-no-colon-test-in-data-positions`, and to `shared-dispatchers-stop-reading-the-colon` where it touches a shared function.

## Definition of done

A list sorted by file name does not close this story. Each body is read.
