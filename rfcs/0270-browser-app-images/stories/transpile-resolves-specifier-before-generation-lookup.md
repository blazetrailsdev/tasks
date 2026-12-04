---
title: "Browser transpile resolves a relative import to its file before the Zeitwerk generation lookup"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11078
claim: "2026-12-04T01:01:11Z"
assignee: "playground-smoke-webkit-service-worker-install-flake"
blocked-by: null
closed-reason: null
---

## Context

trails#11062 made `transpile` (`packages/browser-runtime/lib/modules.ts`) stand in for Node's resolve hook (`packages/ruby-compat/lib/process-adapter.ts:1096-1110`). Node calls `generationOf` on the RESOLVED file URL. The browser instead passes `path.resolve(dirname(fileName), spec)`, which is the raw specifier. `_reloadingLoader` (`packages/zeitwerk/lib/core-ext/kernel.ts:37-51`) needs a `.ts`/`.js` extension, so an extensionless relative import (`./post`) or a directory import never gets `?zeitwerk=N`. After a reload it keeps the stale module. This works today only because every template import carries an extension.

## Acceptance criteria

- `transpile` resolves each relative specifier to the VFS file the module handler in `main.ts` would serve (the same extension and index lookup) before calling `generationOf`.
- A test or smoke step covers an extensionless relative import under `app/` and shows it reloaded after a watched-file edit.
