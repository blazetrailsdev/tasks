---
title: "Playground: boot the Devise gallery in a tab"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime"]
deps: ["playground-seats-gem-engines", "devise-gallery-loads-every-plugin"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6. No Devise app has
booted in a tab, which makes this the riskiest story in the RFC. It comes before most
plugin pages so that a blocker shows up early.

The gallery is not in the New app dialog yet: `devise-gallery-in-the-playground` adds it.
Until then, open it from a local image or through a starter entry that the dialog hides.

## Acceptance criteria

- [ ] The gallery, with every package `devise-gallery-loads-every-plugin` installs, boots in
      a tab with no error in the console.
- [ ] Sign-up, sign-in and sign-out work in the tab.
- [ ] Each engine's locales translate, and its controllers and mailers autoload.
- [ ] The PR body records the boot time and the bytes fetched, next to chat's.
- [ ] A smoke step in Chromium covers the boot and a sign-up.

## Definition of done

Removing a plugin from the app to make it boot does not close this story. File a bug in a
port as its own story in that package's RFC, and make this story depend on it.
