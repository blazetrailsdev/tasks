---
title: "trails-tsc: the view build reports a promise used as a condition"
status: draft
updated: 2026-12-23
rfc: "0000-pundit-gem-port"
cluster: pundit-framework
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. In a view, this block never renders, because a promise is truthy:

```erb
<% if (!policy(post).isEdit()) { %>You may not edit this.<% } %>
```

Nothing reports it. TypeScript accepts the negated form, a new app's ESLint config
ignores `.trails/` and does not read `.tse` files, and the template compiler adds
`await` to statement calls but not inside conditions
(`packages/tse-compiler/lib/emit-js.ts`).

`build-views` already builds a TypeScript program over the compiled views and reports
its diagnostics (`packages/trails-tsc/lib/build-views.ts`), so the type information is
there.

## Acceptance criteria

- [ ] `trails build` reports a promise used as the condition of `if`, `while` or
      `?:`, or as an operand of `!`, or on the left of `&&` and `||`. The error
      names the `.tse` file and line.
- [ ] A union that includes a promise is reported too. `any` is not.
- [ ] An awaited condition is accepted, inside a view block as well.
- [ ] The editor plugin reports it, or a follow-up story is filed for that.
- [ ] Every template trails ships still builds.
