---
title: "actionview lookup, renderer and template spell Rails' argument identifiers; actionview enrolls"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "actionview"
  - "parity"
deps: ["call-args-naming-actionview-helpers-tags", "call-args-naming-actionview-helpers"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11196
claim: "2026-12-06T18:24:20Z"
assignee: "call-args-naming-actionview-lookup-renderer-template"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  actionview  buffers.ts  toString  html_safe  (rawBuffer)
unreceipted  actionview  buffers.ts  capture  html_safe  (newBuffer)
unreceipted  actionview  lookup-context.ts  digestCache  digest_cache  (details)
unreceipted  actionview  lookup-context.ts  withPrependedFormats  new  (viewPaths)
unreceipted  actionview  lookup-context.ts  withPrependedFormats  new  (prefixes)
unreceipted  actionview  lookup-context.ts  detailsKey  details_cache_key  (details)
unreceipted  actionview  lookup-context.ts  find  find  (name)
unreceipted  actionview  lookup-context.ts  find  find  (prefixes)
unreceipted  actionview  lookup-context.ts  find  find  (detailsKey)
unreceipted  actionview  lookup-context.ts  isExists  exists?  (name)
unreceipted  actionview  lookup-context.ts  isExists  exists?  (prefixes)
unreceipted  actionview  lookup-context.ts  isExists  exists?  (detailsKey)
unreceipted  actionview  path-registry.ts  getViewPaths  get_view_paths  (superclass)
unreceipted  actionview  path-registry.ts  castFileSystemResolvers  expand_path  (path)
unreceipted  actionview  path-registry.ts  castFileSystemResolvers  new  (path)
unreceipted  actionview  renderer/abstract-renderer.ts  body  join  (body)
unreceipted  actionview  renderer/abstract-renderer.ts  partialPath  merge_prefix_into_object_path  (dup)
unreceipted  actionview  renderer/collection-renderer.ts  renderCollectionWithPartial  render_collection  (collection)
unreceipted  actionview  renderer/collection-renderer.ts  renderCollectionDerivePartial  new  (paths)
unreceipted  actionview  renderer/collection-renderer.ts  renderCollectionDerivePartial  render_collection  (collection)
unreceipted  actionview  renderer/collection-renderer.ts  renderCollection  build_rendered_collection  (collectionBody)
unreceipted  actionview  renderer/template-renderer.ts  resolveLayout  resolve_layout  (call)
unreceipted  actionview  template.ts  translateLocation  translate_location  (encode!)
unreceipted  actionview  template/error.ts  sourceExtract  formatted_code_for  (sourceCode)
unreceipted  actionview  template/resolver.ts  parse  new  (path)
unreceipted  actionview  template/resolver.ts  buildUnboundTemplate  parse  (from)
unreceipted  actionview  template/resolver.ts  templateGlob  escape_entry  (path)
unreceipted  actionview  template/resolver.ts  templateGlob  join  (path)
unreceipted  actionview  template/sources/file.ts  toString  binread  (filename)
unreceipted  actionview  test-case.ts  constructor  create  (class)
unreceipted  actionview  view-paths.ts  lookupContext  new  (_viewPaths)
unreceipted  actionview  view-paths.ts  lookupContext  new  (_prefixes)
unreceipted  actionview  view-paths.ts  appendViewPath  append_view_paths  (_buildViewPaths)
unreceipted  actionview  view-paths.ts  prependViewPath  prepend_view_paths  (_buildViewPaths)
unreceipted  actionview  view-paths.ts  _buildViewPaths  new  (paths)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- `actionview` is added to `enrollment.callArgsNaming` in `parity.config.ts` once the two `call-args-naming-actionview-helpers*` stories have landed (add them as deps if still open).
- `pnpm parity:api:calls:args` is green.
