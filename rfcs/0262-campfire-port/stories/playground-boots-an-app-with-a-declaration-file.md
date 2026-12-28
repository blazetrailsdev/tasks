---
title: "playground-boots-an-app-with-a-declaration-file"
status: in-progress
updated: 2026-12-28
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11980
claim: "2026-12-28T14:39:05Z"
assignee: "playground-boots-an-app-with-a-declaration-file"
blocked-by: null
closed-reason: null
---

## Context

An app in the playground that holds a `.d.ts` file does not boot:

    Boot failed: Error: Debug Failure. Output generation failed

`syntaxErrors` (`packages/browser-runtime/lib/modules.ts:74`) passes every `.ts` file of the app to
`ts.transpileModule`, from `packages/browser-runtime/lib/main.ts:760`. TypeScript throws for a
declaration file, as it emits nothing for one. An app on Node can hold one, for example to add
types to `ActionView::Base`. The Devise gallery uses a type-only `.ts` file instead
(`examples/devise-gallery/config/devise-helpers.ts`).

## Acceptance criteria

- An app with a `.d.ts` file boots in the playground, and the editor's type checker still reads it.
- A test in `packages/browser-runtime` or `packages/website/playground/test` covers it.
