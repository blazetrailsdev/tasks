---
title: "Playground: boot the Devise gallery in a tab"
status: done
updated: 2026-12-26
rfc: "0424-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime", "website"]
deps: ["playground-seats-gem-engines", "devise-gallery-loads-every-plugin"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11884
claim: "2026-12-26T12:14:38Z"
assignee: "playground-boots-devise"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6. No Devise app has
booted in a tab, which makes this the riskiest story in the RFC. It comes before most
plugin pages so that a blocker shows up early.

This story also adds what the app needs to open in a tab at all. A starter has an entry in
`EXAMPLES` (`packages/website/playground/src/host/examples.ts`), `EXAMPLES` in
`src/host/templates.ts`, `STARTERS` in `scripts/images.ts` and `STARTER_SOURCES` in
`vite.config.ts`. In `scripts/images.ts` the `playground` flag sets the environment, and
also runs chat's Vite build and reads `storage/files`. Chat's
`config/environments/playground.ts` and `config/database.ts` are the precedent for the
app's side.

The New app dialog does not list the gallery yet. `devise-gallery-in-the-playground` does
that.

## Acceptance criteria

- [ ] `config/environments/playground.ts` exists, so the runtime sets
      `TRAILS_RELATIVE_URL_ROOT`. It sets the mailer's URL options from the page's
      location, loads without one, since the image is built on Node, and uses a low
      `stretches` value.
- [ ] The gallery has its own package list, holding what
      `devise-gallery-loads-every-plugin` installs.
- [ ] A starter entry and an image open the gallery at `#app=devise`. The dialog hides it.
- [ ] The flag in `scripts/images.ts` is split, so this starter runs no Vite build. Chat's
      image is unchanged.
- [ ] The gallery boots in a tab with every package on that list, and no error in the
      console.
- [ ] Sign-up, sign-in and sign-out work in the tab.
- [ ] Each engine's locales translate, and its controllers and mailers autoload.
- [ ] The PR body records the boot time and the bytes fetched, next to chat's.
- [ ] A smoke step in Chromium covers the boot and a sign-up.

## Definition of done

Removing a plugin from the app to make it boot does not close this story. File a bug in a
port as its own story in that package's RFC, and make this story depend on it.
