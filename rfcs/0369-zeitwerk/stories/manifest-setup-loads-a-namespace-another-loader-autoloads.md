---
title: "Manifest setup loads a namespace another loader autoloads"
status: draft
updated: 2026-12-14
rfc: "0369-zeitwerk"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while bumping zeitwerk to 2.8.1 (trails#11429). Reproduced on that PR's head; the line predates it.

When a manifest row names a constant that is already defined and has `dirs`,
`Loader#_defineAutoloadsForNamespace` (`packages/zeitwerk/lib/loader.ts:606`) descends with a
synchronous `cref.get()`. If the constant is only an autoload another loader has set, nothing is
loaded yet, and `setup` raises `NameError: uninitialized constant Widget` from `rbConstGet`
(`packages/zeitwerk/lib/cref.ts:65`).

Upstream's `visit_subdir` descends with `cref.get`, which runs the other loader's autoload
(`vendor/zeitwerk/v2.8.1/lib/zeitwerk/loader.rb:575`). The live walk ports that as
`await autoloadGet(cref)` (`visitSubdir`, `packages/zeitwerk/lib/loader.ts:726`), and works.

Layout that reproduces it, with two loaders:

- loader A, root `a`: `a/widget.ts` exports `class Widget {}`
- loader B, root `b`: `b/widget/x.ts` exports `X = 1`
- build B's manifest alone, set A up, set `B.manifest`, then `await B.setup()`

Live: `B.loadFile("b/widget/x.ts")` answers 1. Manifest: `B.setup()` raises. An application and an
engine that share a namespace across loaders hit this in a built app only.

The same arm also omits upstream's log line
`the namespace #{cref} already exists, descending into #{subdir}` (`loader.rb:574`).

## Acceptance criteria

- [ ] The manifest arm reads the defined constant with `await autoloadGet(cref)`, as `visitSubdir` does.
- [ ] It logs the "already exists, descending into" line once per directory in the row's `dirs`.
- [ ] A test in `packages/zeitwerk/test/manifest.trails.test.ts` covers the two-loader layout above and fails without the fix.
- [ ] The shadowing arm beside it still never loads the constant when the row has no `dirs`.
