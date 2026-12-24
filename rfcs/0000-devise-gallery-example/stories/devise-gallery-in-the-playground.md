---
title: "Playground: offer the Devise gallery, and smoke-test sign-up through the email"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: gallery-playground
packages: ["website", "browser-runtime"]
deps: ["playground-opens-launched-urls", "devise-gallery-core-modules", "playground-boots-devise"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 5 and 6. A starter needs
an entry in each of: `EXAMPLES` (`packages/website/playground/src/host/examples.ts`),
`EXAMPLES` in `src/host/templates.ts`, `STARTERS` in `scripts/images.ts`, and
`STARTER_SOURCES` in `vite.config.ts`. In `scripts/images.ts` the `playground` flag also
runs chat's Vite build and reads `storage/files`. Chat's
`config/environments/playground.ts` and `config/database.ts` are the precedent for the
app's side.

## Acceptance criteria

- [ ] "Devise gallery" is in the New app dialog and opens at `#app=devise`. It is fetched
      only when opened.
- [ ] `config/environments/playground.ts` sets the mailer's URL options from the page's
      location and loads without one, since the image is built on Node.
- [ ] It uses a low `stretches` value. Sign-up in the tab takes under a second on the CI
      runner.
- [ ] The flag in `scripts/images.ts` is split, so this starter runs no Vite build.
- [ ] The entry sets `newest`, so seeded accounts are not expired in an old image.
- [ ] The smoke test signs up, gets the message in a new tab, follows its link and is
      signed in, in Chromium, Firefox and WebKit. It repeats this with `window.open`
      replaced by one that returns `null`.
- [ ] The smoke test has a transfer limit for this starter, and checks that opening the
      blog requests none of its chunks.
- [ ] The playground README describes the example, with a screenshot of the index and of
      an opened message.
