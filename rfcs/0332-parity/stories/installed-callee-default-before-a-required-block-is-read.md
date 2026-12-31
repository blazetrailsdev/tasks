---
title: "installed-callee-default-before-a-required-block-is-read"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`installedCalleeParams` in `packages/parity/lib/api-compare/extract-ts-api.ts` reads an installed package's callee from its `.d.ts`, and the call-args gate drops `undefined` or `null` padding of a parameter that signature marks optional (`stripBlockTailPadding`, `packages/parity/lib/api-compare/call-args.ts`).

A default before a required parameter is not marked. For

```ts
info(progname: string | null = null, block: () => string): boolean
```

`tsc` emits `info(progname: string | null | undefined, block: () => string): boolean`, which is also what a required parameter that admits `undefined` looks like. So `logger.info(undefined, () => "hello")` against `logger.info { "hello" }` is still reported in a repository that installs the package, and is clean in the workspace, where the source shows the default.

The `.d.ts` cannot tell the two apart. The package's emitted `.js` keeps the default (`info(progname = null, block)`).

Found in review of trails#12108, left over from `call-args-padding-resolves-a-callee-in-an-installed-package`.

## Acceptance criteria

- [ ] Padding of a defaulted parameter that sits before a required block is dropped for an installed callee, with a test whose callee is only in `node_modules`.
- [ ] Padding of a required parameter whose type admits `undefined` still fails, with a test.
