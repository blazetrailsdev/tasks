---
title: "Chat: boot examples/chat in a playground tab, with a playground environment"
status: in-progress
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [examples, browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 1000
priority: null
pr: trails#11556
claim: "2026-12-18T18:20:22Z"
assignee: "chat-boots-in-a-playground-tab"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Chat in the playground", records the operator's request and rulings of 2026-12-18.

The browser runtime loads a fixed set of 18 framework entries (`packages/browser-runtime/lib/package-names.ts`) and stubs Node built-ins, failing at call time (`packages/browser-runtime/vite.ts`, `nodeBuiltinStubs`). `examples/chat/package.json` depends on about 45 `@blazetrails/*` packages, including Active Storage, Action Text, Lexxy, the Solid gems, Stimulus, bcrypt, jbuilder, nokogiri, web-push, geared-pagination, rqrcode and the two under `examples/chat/packages/`. Some have native or Node-only parts: `bcrypt`, `nokogiri` (`libxml2-wasm`), `web-push` and `lib/restricted-http` (sockets).

`examples/chat` is also set up for a server: `config/database.ts` uses `node-sqlite` with four databases, `config/cable.ts` Solid Cable, production Solid Queue with the `bin/jobs` process, `config/storage.ts` uploads on disk, and `config/initializers/vips.ts` loads libvips at boot. A tab has one `expo-sqlite` database (`examples/browser-sqlite/config/database.ts`), Action Cable on the in-tab transport with the async adapter (`packages/browser-runtime/lib/preview-cable.ts`), no second process and a virtual filesystem (`packages/browser-runtime/lib/vfs.ts`). Upstream's `performance` environment is the precedent for an extra environment.

The playground serves no `SharedArrayBuffer`, so `wasm-vips` cannot run there (`packages/website/docs/playground/index.md`, "needs no COOP/COEP headers"), and the operator ruled out image variants in the playground.

## Acceptance criteria

- [ ] Every `@blazetrails/*` package `examples/chat` imports loads in a tab; chat's packages load only when chat is opened, and the blog and Bookshelf examples download no more than before (measured in the PR)
- [ ] bcrypt hashes and checks passwords in the tab with the same results as under Node, through `bcryptjs` or equivalent, and nokogiri parses through `libxml2-wasm`
- [ ] A package whose work needs a server (web-push delivery, outbound HTTP for unfurls) loads, and its calls fail with a message naming the playground, not an unhandled stub error
- [ ] A `playground` environment: one `expo-sqlite` database; Action Cable on the async adapter; jobs on an in-tab adapter, so mention and unread work happens without `bin/jobs`; a cache store with no database of its own; uploads stored with the playground's app data; SSL not forced
- [ ] In the `playground` environment vips is not loaded, and every variant resolves to its original file through a no-op transformer registered for that environment, so `isVariable()` stays true and `User#avatarVariant` and the account logo show the image at its stored size with no change to their code. The attachment helper's image moved to `playground-tab-analyzes-images` (operator, 2026-12-19): without analysis campfire renders a message's upload as a link
- [ ] `config/vite.json` has a `playground` entry, and the playground build runs chat's Vite build for it, so the layout's `viteStylesheetTag`, `viteJavascriptTag` and `viteImageTag` find their manifest entries
- [ ] Development, test and production behave as before, and the chat app's test suite passes. Every file changed outside `config/environments/playground.ts` (for example `config/database.ts`, `config/cable.ts`, `config/storage.ts`, and guards in `vips.ts`, `vapid.ts` or `storage-paths.ts`) is listed in the PR with its reason
- [ ] An unlisted playground example (`listed: false` in `EXAMPLES`, like `new`) loads `examples/chat`'s own files and boots it; it is reachable by deep link for the stories that follow
- [ ] In that example, in Chromium: first-run setup creates the account, sign-out and sign-in work with CSRF, a message sent through a plain form submission is saved. The uploaded image shown after a restart moved to `playground-tab-analyzes-images` (operator, 2026-12-19)
