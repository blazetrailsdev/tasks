---
title: "Playground: blog and Bookshelf precache no more than before chat's packages joined the build"
status: closed
updated: 2026-12-18
rfc: "0262-campfire-port"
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
closed-reason: "The operator accepted the overhead on 2026-12-18: chat's playground build adds 409 KB (1.6%) to blog and Bookshelf on desktop and 407 KB (2.4%) on phones (trails#11556)."
---

## Context

Split from `chat-boots-in-a-playground-tab` (trails#11556). That PR adds chat's 87 `@blazetrails/*` entries to the playground build (`packages/browser-runtime/lib/package-names.ts` `CHAT_PACKAGE_NAMES`, emitted by `trailsPackageUrls` in `packages/browser-runtime/vite.ts`). It also keeps every chunk only chat reaches out of the offline precache.

Measured in that PR from local `vite build`s, the precache for a blog or Bookshelf visit grew:

- desktop: 24,882,315 B → 25,291,596 B (+409 KB, +1.6%)
- phone (no `assets/editor`): 16,689,042 B → 17,096,407 B (+407 KB, +2.4%)

The extra is in chunks blog also loads (`constants.generated`, `base`, `index`). Chat's entries are emitted with `preserveSignature: "strict"` and keep exports of modules blog shares, so Rollup cannot tree-shake that code out of those chunks. Building chat's packages separately would load a second copy of the framework in the tab.

## Acceptance criteria

- [ ] The blog and Bookshelf examples precache no more bytes than on main before trails#11556, measured from `vite build` output in the PR; or the operator accepts the measured overhead
