---
title: "react-native-example-bundle-breaks-on-computed-imports"
status: draft
updated: 2026-12-13
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["sqlite3"]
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

`examples/react-native-notes` no longer bundles on `main`. Found while landing
the platform-adapter stories (the example was last proven before the sqlite3
engines moved into `@blazetrails/sqlite3`).

1. `packages/sqlite3/lib/engine/expo-sqlite.ts:62` loads the driver with a
   computed `import(specifier)`. `examples/react-native-notes/babel/computed-import-rejects.js`
   replaces every computed `import()` with a rejected promise, so the engine
   can never load `expo-sqlite`, and the example's node-module shim (with its
   bigint conversion) is bypassed.
2. The same plugin leaves a top-level `await` over the rejected promise in
   `packages/sqlite3/lib/engine/bun-sqlite.ts:56` and
   `packages/activesupport/lib/xml-mini/nokogiri.ts:9`. Metro emits no top-level
   await, so the minify step fails on both files.

With both worked around by local stubs, the headless run prints all six
expected lines. Related: `expo-sqlite-driver-loads-expo-sqlite-through-node-module`
and `expo-sqlite-driver-binds-bigint-android-bridge-rejects`.

## Acceptance criteria

- The example bundles with Metro (minified) from a clean checkout with no local
  stubs, and its headless run prints the expected lines.
- `expo-sqlite` is reachable by Metro's static resolution from the engine.
- Neither `bun-sqlite.js` nor `xml-mini/nokogiri.js` puts a top-level `await`
  in the example's bundle.
