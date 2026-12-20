---
title: "browser-runtime: importMetaPaths skips template-literal text without hiding later import.meta uses, with a test"
status: in-progress
updated: 2026-12-20
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 3
pr: trails#11634
claim: "2026-12-20T19:41:36Z"
assignee: "chat-ensure-attachment-analyzed-loads-first"
blocked-by: null
closed-reason: null
---

## Context

`packages/browser-runtime/vite.ts` `importMetaPaths` rewrites `import.meta.dirname` / `import.meta.filename` in framework `dist/` modules to their seat in the tab. trails#11556 dropped the template-literal alternative from its literal-skipping regex. A template like `routes${extname(...)}` made a later backtick open a fake literal that hid the next real `import.meta.dirname` (activestorage and actiontext `engine.js`), and chat's boot failed with "no implicit conversion of nil into String".

Two gaps remain:

- No test pins the fix.
- `import.meta.dirname` written as text inside a template literal is now rewritten (for example `activerecord-cli/lib/init.ts` `DB_GLUE`, not in the tab's package list today). An apostrophe in a template literal's text can still open a fake `'…'` literal.

## Acceptance criteria

- [ ] A browser-runtime test runs the `importMetaPaths` transform on source with an interpolated template literal followed by a real `import.meta.dirname`, and asserts the real one is rewritten
- [ ] The transform skips `import.meta.*` text inside template literals (including ones with `${}` and apostrophes) without missing real uses after them, e.g. by walking the source with a tokenizer instead of a regex
