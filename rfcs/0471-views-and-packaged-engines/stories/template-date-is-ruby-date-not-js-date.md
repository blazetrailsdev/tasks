---
title: "A template's Date is Ruby's Date from TopLevel, so new Date(iso) throws"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "template-date-is-ruby-date-not-js-date"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trailmap#265 (`app/views/logs/index.html.tse`).

A `.tse` template resolves a bare name through `locals`, the view, and then
`TopLevel` (`packages/ruby-compat/lib/classpath.ts:299`) before `globalThis`.
That is the lookup the compiled template emits (`__lookup` in
`.trails/views/**.tse.ts`). `TopLevel` holds Ruby's `Date` (`@blazetrails/date`),
so `new Date(iso)` in a template builds a Ruby `Date`, not a JS one, and throws
`TypeError: invalid year (not numeric)` at render. The same expression in a helper
module is JS's `Date`. trailmap moved the date math into `LogsHelper` to get around it.

Ruby's constant lookup may be the intended semantics, since ERB's `Date` is Ruby's.
But nothing says so, and the failure points at `date.js`, not at the name.

## Acceptance criteria

- Decide and document which `Date` a template sees: the actionview README or
  template docs name the TopLevel-before-globalThis order and the JS globals it shadows.
- Either a template's `new Date(string)` works as JS does, or the error names the
  shadowing (e.g. "Date in a template is Ruby's Date; use globalThis.Date").
- A test in actionview renders a template that uses `Date` and asserts the chosen behaviour.
