---
title: "trails-tsc: type-checking an app reports a promise used as a condition in a view"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-framework
packages: ["trails-tsc", "trailties"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:39Z"
assignee: "views-reject-a-promise-used-as-a-condition"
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

The check does not belong in `build-views`, which prints type diagnostics only when
emit is skipped (`emitViews`, `packages/trails-tsc/lib/build-views.ts`). View type
errors come from type-checking the app's `tsconfig.json`, which includes
`.trails/views`. `trails build` does that in its `typecheck` step
(`packages/trailties/lib/commands/build.ts`), unless given `--no-check`. A new app's
`build` script runs `trails build` (`templates/package.json.tt`).

## Acceptance criteria

- [ ] Both `trails build` and the `build` script of a generated app fail on the
      example above, with a test that runs the generated script. `trails build --no-check` skips it, as
      it skips every type error.
- [ ] The check reports a promise used as the condition of `if`, `while` or
      `?:`, or as an operand of `!`, or on the left of `&&` and `||`. The error
      names the `.tse` file and line.
- [ ] A union that includes a promise is reported too. `any` is not.
- [ ] An awaited condition is accepted, inside a view block as well.
- [ ] The editor plugin reports it, or a follow-up story is filed for that.
- [ ] Every template trails ships still builds.
