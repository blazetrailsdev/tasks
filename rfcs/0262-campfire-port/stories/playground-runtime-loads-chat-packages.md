---
title: "Playground runtime: load the packages examples/chat imports"
status: ready
updated: 2026-12-18
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator request, 2026-12-18: the chat app appears in the website playground with enough seed data to feel like a chat that is in use. Rulings the same day: the playground runs `examples/chat` itself, not a trimmed copy; the seed is small (about 500 messages); the stories live in RFC 0262.

The browser runtime loads a fixed set of 18 framework entries (`packages/browser-runtime/lib/package-names.ts`) and stubs Node built-ins, failing at call time (`packages/browser-runtime/vite.ts`, `nodeBuiltinStubs`). `examples/chat/package.json` depends on about 45 `@blazetrails/*` packages, among them Active Storage, Action Text, Lexxy, Solid Cable, Solid Cache, Solid Queue, Stimulus, bcrypt, jbuilder, nokogiri, image-processing, web-push, geared-pagination, rqrcode and the two packages nested under `examples/chat/packages/`. Some have native or Node-only parts: `bcrypt` (`bcrypt`, with `bcryptjs` beside it), `nokogiri` (`libxml2-wasm`), image processing (`wasm-vips`, `packages/activestorage/lib/vips.ts`), `web-push` and `lib/restricted-http` (sockets).

## Acceptance criteria

- [ ] Every `@blazetrails/*` package `examples/chat` imports, at the entry points it imports, is in the runtime's package set and loads in a tab
- [ ] bcrypt hashes and checks passwords in the browser with the same results as under Node, through `bcryptjs` or equivalent, with no change to `has_secure_password`'s callers
- [ ] nokogiri parses through `libxml2-wasm`, and image variants through `wasm-vips`, in the tab
- [ ] A package whose work needs a server (web-push delivery, outbound HTTP for unfurls) loads, and its calls fail with a message naming the playground, not an unhandled stub error
- [ ] The blog and bookshelf examples still boot, and their download does not grow: chat's packages load only when chat is opened
- [ ] The measured size of the chat-only chunks is recorded in the PR
