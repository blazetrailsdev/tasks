---
title: "A generated app type-checks against a constant table that follows the file tree"
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: typed-index
packages: ["trailties", "zeitwerk", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11319
claim: "2026-12-10T01:12:32Z"
assignee: "generated-app-sees-a-live-constant-table"
blocked-by: null
closed-reason: null
---

## Context

`writeArtifacts` writes `.trails/autoload/<tag>/constants.generated.d.ts`
(`packages/zeitwerk/lib/loader/manifest.ts:163-166`), a module augmentation of
`ConstantTable`. Two things keep an application from using it:

- the generated `tsconfig.json` does not include it
  (`packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt`,
  whose `include` lists `.trails/template-registry-augmentation.d.ts`,
  `.trails/routes-augmentation.d.ts` and `.trails/views` only). Among the
  examples, only `examples/electron-writebook/tsconfig.json:38` does;
- it is written by `trails build` alone, and `build --watch` writes it once at
  start (`packages/trailties/lib/commands/build.ts:74`), so a model added
  during development is missing until the next build.

## Acceptance criteria

- [ ] `tsconfig.json.tt` includes `.trails/autoload/*/constants.generated.d.ts`,
      and the examples follow.
- [ ] `bin/trails build --watch` rewrites the file when a file under an
      autoload root is added, removed or renamed, where it writes it once at
      start now. It writes only when the content differs, so the editor's
      language service is not restarted on every change. This needs no
      plugin, so the story stands under any ruling on RFC open question 1.
- [ ] Where the plugin's server mode is on, the server does the same from
      its own watcher, through the same function. That criterion is skipped,
      and said to be, if this story lands before
      `plugin-loads-app-code-through-the-module-runner`.
- [ ] In a fresh `trails new` app, after `bin/trails build` has run once,
      `constantize("Post")` type-checks as `typeof Post` in the editor and
      under `bin/trails build`, with no hand edit.
- [ ] A namespace row keeps its `object` type (`manifest.ts:148`).
- [ ] `bin/trails build` on a clean checkout, with no server ever started,
      still type-checks: it writes the table before it checks
      (`build.ts:51`).
