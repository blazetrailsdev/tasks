---
title: "A generated app type-checks against a constant table that follows the file tree"
status: draft
updated: 2026-12-08
rfc: "0000-zeitwerk-native-js-vite-ssr-plugin"
cluster: typed-index
packages: ["trailties", "zeitwerk", "trails-tsc"]
deps: ["plugin-loads-app-code-through-the-module-runner"]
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
- [ ] The plugin writes the file when the server starts and when a file under
      an autoload root is added, removed or renamed. It writes only when the
      content differs, so the editor's language service is not restarted on
      every reload.
- [ ] In a fresh `trails new` app, after `bin/trails server` has started once,
      `constantize("Post")` type-checks as `typeof Post` in the editor and
      under `bin/trails build`, with no hand edit.
- [ ] A namespace row keeps its `object` type (`manifest.ts:148`).
- [ ] `bin/trails build` on a clean checkout, with no server ever started,
      still type-checks: it writes the table before it checks
      (`build.ts:51`).
