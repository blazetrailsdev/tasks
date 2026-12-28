---
title: "transpile, the console and zeitwerk accept every declaration file name"
status: draft
updated: 2026-12-28
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`syntaxErrors` (`packages/browser-runtime/lib/modules.ts`) accepts every TypeScript declaration file name since trails#11980, `logo.d.svg.ts` included. The other readers exclude only `.d.ts`:

- `transpile` (`packages/browser-runtime/lib/modules.ts:41`) calls `ts.transpileModule` under the real name, which throws `Debug Failure. Output generation failed`.
- the console's model import (`packages/browser-runtime/lib/main.ts:746`, `evaluate`)
- `isJsExtension` (`packages/zeitwerk/lib/loader/file-system.ts:100`)

So an autoloaded or console-imported `logo.d.svg.ts` passes the syntax check and fails at import. By reading and by the reviewer's check of `transpileModule`; not run in a browser. The filter in `evaluate` that skips `/app/models/*.d.ts` has no test either.

## Acceptance criteria

- [ ] A `.d.<ext>.ts` file in `app/models` does not break the console or autoloading in the playground.
- [ ] A test covers the console skipping a declaration file in `app/models`.
