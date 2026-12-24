---
title: "devise-gallery: the app, its layout, its index page and its mail setup"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: gallery
packages: ["letter-opener"]
deps: ["letter-opener-delivery-method-and-trailtie"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 1, 2 and 4. Generate it with `trails new devise-gallery`, then
`devise:install`, `devise-invitable:install`, `devise-security:install` and
`devise:passwordless:install`. `examples/twitter-clone` is the nearest precedent for a
Devise app, and `examples/chat` for one that runs in the playground.

This is the first app to load all five Devise packages together. Three of them patch Devise
when they load.

## Acceptance criteria

- [ ] `examples/devise-gallery` boots with `bin/trails server`, with all nine packages in
      `package.json`.
- [ ] The index lists every plugin in RFC § Design 1 with one line on what it adds, and
      links to its page or says it is coming.
- [ ] Each plugin page has the same parts: what the plugin adds, the flow to try, the demo
      buttons, and the files to read. The layout is usable at phone width and in light and
      dark.
- [ ] The layout shows who is signed in for each scope, with a sign-out for each.
- [ ] `config/initializers/devise.ts` sets `signOutAllScopes` to false and `mailer` to
      `Devise::Passwordless::Mailer`.
- [ ] Controllers outside the strict page override `isIgnorePasswordExpire` and
      `isIgnoreParanoidVerificationCode`.
- [ ] Development uses `letterOpener`. The test environment sets `LAUNCHY_DRY_RUN`, so no
      test opens a browser.
- [ ] A README covers running it, what is where, and why there are four account types.
- [ ] A test boots the app and loads every page. The new example is run by a CI job, and
      `pnpm guards` passes.

## Notes

If the packages conflict when loaded together, file the bug in that package's RFC with the
Ruby `file:line`. Do not work around it in the app without a story to remove the workaround.
