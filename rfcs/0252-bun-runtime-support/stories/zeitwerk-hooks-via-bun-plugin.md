---
title: "Generation-keyed module loader on ProcessAdapter (query-string Bun.plugin onResolve on Bun) so zeitwerk reloads"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: runtime
packages: [ruby-compat, zeitwerk]
deps: [runtime-detection-and-bun-process-adapter]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#10886
claim: "2026-11-29T00:28:38Z"
assignee: "zeitwerk-hooks-via-bun-plugin"
blocked-by: null
closed-reason: null
---

## Context

zeitwerk's only hook is the `resolve` hook in `zeitwerk/lib/core-ext/kernel.ts:34-55`, which appends `?zeitwerk=<generation>` to the URL. Bun 1.3.6 ignores query strings when it caches modules, and `onResolve` paths that carry a query fail with ENOENT. The RFC's § Module hooks has the spike table and the design.

## Acceptance criteria

- [ ] `ProcessAdapter.registerGenerationalLoader(generationOf)` exists, where `generationOf(path)` answers a generation, or `undefined` for a file it does not manage. The Node adapter implements it with today's `registerHooks` resolve hook, unchanged.
- [ ] The Bun adapter implements it with a `Bun.plugin` `onResolve` that, for files `generationOf` answers a generation for, returns the resolved absolute path with `?zeitwerk=<generation>` appended, the same URL shape the Node hook produces. It strips any existing query from the importer before resolving relative specifiers. No plugin namespace or `onLoad`. Requires Bun >= 1.4.0; on an older Bun the adapter throws a clear error naming the floor.
- [ ] A Bun test covers a model that statically imports `./application-record.ts`: after editing both and bumping the generation, the re-import sees both edits.
- [ ] `kernel.ts` calls the new member; zeitwerk's existing tests pass unchanged on Node.
- [ ] Under Bun, a zeitwerk `Loader` reloads a model and its statically imported parent. The generated-app check moved to `bun-generated-app-boot-active-job-options-toh`, because a generated app does not boot under Bun yet.

## Ruling (operator, 2026-11-27)

RFC Open questions 2 and 3: minimum Bun is 1.4.0, and the Bun adapter uses the query-string resolver above instead of a namespace. The namespace approach fails on a real app because a nested static import bypasses the plugin and the dependency never reloads. Measured with a `?zeitwerk=<gen>` `onResolve` on a model plus `application-record.ts`: Bun 1.3.7–1.3.13 fail with `ENOENT`, 1.3.14 with `Cannot find module '…?zeitwerk=1'`, and 1.4.0–1.4.5 pick up edits to both files.
