---
title: "render of a strict-locals partial accepts its declared locals"
status: blocked
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: "Waits on trails#12050, still open: it adds the code this story changes (the strict-locals render types in actionview)."
closed-reason: null
---

## Context

A strict-locals partial with no `types:` block registers its locals as `NoExtraKeys<{ … }>` (`packages/trails-tsc/lib/plugins/tse.ts:34`). `NoExtraKeys<T>` (`packages/actionview/lib/index.ts:108`) is `T & { [K in Exclude<string, keyof T>]?: never }`, and `Exclude<string, "opt">` is `string`, so the second half is a string index of `never` that rejects every key, the declared ones included. With `_opt.html.tse` = `<%# locals: (opt:, wide: false) %>`, `render({ partial: "tags/opt", locals: { opt: 1, wide: true } })` is "No overload matches this call".

Rails passes the locals through and raises only for an unknown or missing one (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template.rb:449-540`). Found in the review of trails#12050, which fixed the collection render only (`NamedLocalsExcept` in `packages/actionview/lib/render-context.ts`).

## Acceptance criteria

- A single render of such a partial, by hash or by name, accepts its declared locals, and rejects a literal with an unknown or missing one.
- A case in `packages/trails-tsc/test/build-views-typing.trails.test.ts` covers both.
