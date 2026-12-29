---
title: "Rule on what an async resolve block does"
status: blocked
updated: 2026-12-29
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: does an async resolve block raise (what trails#11999 does), or do polymorphicUrl, polymorphicPath, linkTo and redirectTo answer a promise for such a record?"
closed-reason: null
---

## Context

Rails' `resolve` block may read an association where it stands, because the read is synchronous
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/route_set.rb:674-700`,
`add_polymorphic_mapping` and `CustomUrlHelper#call`). In trails an association read is a promise. A
`direct` block may be `async`, since the caller awaits its helper (`docs/porting/promises.md`, "A
`direct` block may be async"). A `resolve` block has no helper: `linkTo("x", record)`,
`redirectTo(record)`, `formWith({ model })` and `polymorphicPath(record)` reach it and answer a string
at once.

trails#11999 makes an async `resolve` block raise an `ArgumentError` in
`RouteSet#addPolymorphicMapping` (`packages/actionpack/lib/action-dispatch/routing/route-set.ts`).
Without the check the URL is `[object Promise]`. Rails has no such raise, and the operator has not
ruled on it.

## Acceptance criteria

- The operator rules on one of these, and `docs/porting/promises.md` records it:
  - an async `resolve` block raises, and the receipt on `addPolymorphicMapping` becomes `PERMANENT`;
  - `polymorphicUrl`, `polymorphicPath` and every caller answer a promise for such a record, and the
    raise is deleted.
- `route-set.trails.test.ts` covers the chosen behaviour.
