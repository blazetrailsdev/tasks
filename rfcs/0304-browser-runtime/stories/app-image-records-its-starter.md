---
title: "An app's image records its starter, so a copy boots without the apps list"
status: draft
updated: 2026-12-25
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11835 picks a tab's package list, engines and type declarations from its app's
starter. `packages/browser-runtime/lib/main.ts:236-242` reads the starter from the `apps`
table, with `starterOf` in `lib/app-image.ts:32`. That table is in its own OPFS pool, apart
from the app's image.

When a tab runs on a copy of its database and the `apps` read also fails, `main.ts:238`
warns and goes on with an empty list. `starterOf` then tries the app's id as a starter id,
and falls back to the first starter, `blog`. A starter app is right, because its id is its
starter. An app made with New app or Duplicate has a generated id, so one made from chat
gets the blog's packages and fails on `import "@blazetrails/activestorage/engine"`.

`trails_meta` in the image does not record the starter. `lib/sqlite-worker.ts:222` (`create`)
and `:275` (`fork`) write `name`, which is the app's display name.

The empty-list fallback has no committed test. It was checked once, by making `withApps`
throw in a dev server.

This is runtime code with no Rails counterpart.

## Acceptance criteria

- [ ] The image records its starter in `trails_meta`, written when starter images are built
      and by `create` and `fork`. Rename does not change it.
- [ ] A copy already saved in OPFS without the key still finds its starter from the `apps`
      table.
- [ ] A fork of chat, running on another tab's copy with the `apps` pool unreadable, boots
      with chat's packages and engines.
- [ ] A test covers that case, and one where a starter app boots with the pool unreadable.
