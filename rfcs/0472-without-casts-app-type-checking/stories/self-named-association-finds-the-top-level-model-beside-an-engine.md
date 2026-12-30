---
title: "A self-named association finds the top-level model when an engine has one of the same name"
status: blocked
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: "Waits on trails#12050, still open: it adds the code this story changes (selfNamedTargets and associationTargetsOf in activerecord-cli)."
closed-reason: null
---

## Context

`selfNamedTargets` (`packages/activerecord-cli/lib/type-virtualization/auto-import.ts`) finds the top-level model for an association named after its owner through `topLevel`, which needs one directory that contains every model of that name. With `/a/app/models/author.ts`, `/a/app/models/admin/author.ts` and `/a/engines/blog/app/models/blog/author.ts`, no directory does, so `belongsTo("author")` in `admin/author.ts` is typed as `Admin::Author` itself.

Rails tries `::Author` first, whatever other `Author` constants exist (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/reflection.rb:426-432`, `_klass`). Found in the review of trails#12050 (finding H).

The review of trails#12050 (finding O) found two more layouts that come out wrong, both with `root: "/app"` and `belongsTo("author")` in the nested model:

- `app/active-record/admin/author.ts` and `app/active-record/admin/x/author.ts`, with no `::Author`: typed as `Admin::Author`. Rails tries `::Author`, gets a `NameError` and falls back to the owner. The `/app/models/` guard in `selfNamedTargets` does not cover other autoload directories.
- `app/active-record/author.ts` and `app/models/admin/author.ts`: typed as the owner, though `::Author` exists.

Converged shape: `constantPath`, in the same file since trails#12049, answers which constant a model file defines, so no directory guess is needed. Pass the namespaces (`root` and the constant table) through `associationTargetsOf` (`tsc-wrapper/ar-models-plugin.ts`) to `selfNamedTargets`, from the plugin and from `--print-virtualized` in `tsc-wrapper/cli.ts`, and find the target with:

```ts
const named = [...modelRegistry].filter((key) => classKeyName(key) === info.name);
const pathOf = (key: string) => constantPath(namespaces, classKeyFile(key), info.name);
const top =
  named.find((key) => pathOf(key) === underscore(info.name)) ??
  topLevel(named.filter((key) => pathOf(key) === undefined));
```

The two existing directory guards stay, for a caller with no `root`. The reviewer patched a build this way: all three layouts come out right, and `test:types:virtualized` is clean.

## Acceptance criteria

- In the engine layout, `belongsTo("author")` in `admin/author.ts` is typed `import("../author.js").Author`.
- With `app/active-record/admin/author.ts` and `app/active-record/admin/x/author.ts` and no top-level `Author`, `belongsTo("author")` in the nested model is typed as its owner.
- With `app/active-record/author.ts` and `app/models/admin/author.ts`, `belongsTo("author")` in `admin/author.ts` is typed as the top-level `Author`.
- `--print-virtualized` prints the same types.
- Cases in `packages/activerecord-cli/test/ts-plugin/ts-plugin.test.ts` cover the three layouts.
