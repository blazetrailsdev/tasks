---
title: "Chat: load chat's packages in the playground tab and boot it as an unlisted example"
status: done
updated: 2026-12-19
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11556
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `chat-boots-in-a-playground-tab`. That PR added the `playground` environment to `examples/chat` (`config/environments/playground.ts`, the `playground` entries in `config/database.ts`, `config/cable.ts` and `config/vite.json`, and a playground guard in `config/initializers/vips.ts`). This story covers the browser-runtime side.

- `packages/browser-runtime/lib/package-names.ts`: the fixed list of 18 framework entries. Chat imports about 45 `@blazetrails/*` packages (`examples/chat/config/application.ts`).
- `packages/browser-runtime/vite.ts` `nodeBuiltinStubs`: Node built-ins fail at call time with "is not available in the browser".
- `packages/website/playground/src/host/examples.ts` `EXAMPLES` and `packages/website/playground/src/templates.ts`: the example file globs.
- Rails: `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/engine.rb:103` (`:disabled` → `NullTransformer`), which the playground environment uses.

## Acceptance criteria

- [ ] Every `@blazetrails/*` package `examples/chat` imports loads in a tab, and chat's packages load only when chat is opened. The blog and Bookshelf examples download no more than before (measured in the PR)
- [ ] bcrypt matches Node through `bcryptjs` or an equivalent, and nokogiri parses through `libxml2-wasm`
- [ ] web-push delivery and outbound HTTP load, and their calls fail with a message naming the playground
- [ ] The playground build runs chat's Vite build for the `playground` vite.json entry, so the manifest lookups in the layout resolve
- [ ] An unlisted `chat` example (`listed: false`) loads `examples/chat`'s files and boots in the `playground` environment, reachable by deep link
- [ ] In Chromium: first-run setup, sign-out and sign-in with CSRF, a message sent through a plain form submission. The uploaded image shown after a restart moved to `playground-tab-analyzes-images` (operator, 2026-12-19)
