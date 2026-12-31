---
title: "The playground precaches the class macro chunks on phones, which never load them"
status: draft
updated: 2026-12-31
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/vite.config.ts:49` lists in `EDITOR_ONLY` the modules whose
chunks are named `assets/editor-*`. A phone, which shows no editor, skips `assets/editor`
files when it precaches (`packages/website/playground/src/host/main.ts:1651`).

The list has `/dist/model-macros.js`, but not `packages/devise/lib/macro-members.ts`,
which all five Devise registrations share. That module gets its own chunk, named
`assets/macro-members-*`, so a phone precaches a file only the type checker uses. The
file is tiny: the cost is one extra request. Found in review of trails#12097.

This is playground build configuration, with no Rails counterpart.

`registeredMacros` in `packages/website/playground/src/host/model-types/virtualizer.ts`
says it finds macros as `trails build` finds them. `trails build` also reads the app's own
`trails.modelMacros` (`packages/activerecord-cli/lib/tsc-wrapper/registered-macros.ts`);
the playground reads only its dependencies'. No starter registers macros of its own.

## Acceptance criteria

- [ ] `EDITOR_ONLY` covers `/dist/macro-members.js`.
- [ ] In a production build of the playground, every chunk that holds only class macro
      registrations or `macro-members` is named `assets/editor-*`, including the entry
      chunk that only re-exports another chunk (it has no modules of its own, so
      `editorOnlyFileName` does not match it).
- [ ] A check fails if such a chunk loses the `editor-` name.
- [ ] The comment on the playground's `registeredMacros` says it reads only the app's
      dependencies.
