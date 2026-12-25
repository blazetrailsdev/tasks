---
title: "Playground: give each starter its own package list instead of one for chat"
status: done
updated: 2026-12-25
rfc: "0424-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime", "website"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11835
claim: "2026-12-25T01:16:42Z"
assignee: "playground-packages-per-starter"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6.
`packages/browser-runtime/lib/package-names.ts` has `PACKAGE_NAMES` and
`CHAT_PACKAGE_NAMES`. `trailsPackageUrls` in `packages/browser-runtime/vite.ts` resolves
the second against `examples/chat` and collects `chatOnly` chunks, which `offlinePrecache`
leaves out. `STARTER_SOURCES` in `packages/website/playground/vite.config.ts` names the
output chunks, and `scripts/declarations.ts` builds the type checker's declarations from
`PACKAGE_NAMES` alone.

## Acceptance criteria

- [ ] Package names are a map from starter to list, each resolved from that starter's own
      directory.
- [ ] A chunk only one starter needs is left out of the precache and out of every other
      starter's first load. A chunk two lazy starters share is also left out.
- [ ] Chat's behavior does not change: `pnpm playground:smoke` passes with its transfer
      limit unchanged.
- [ ] The type checker gets a starter's declarations only when that starter is open.
- [ ] An app that imports a package outside its list still gets the error naming the
      import.
