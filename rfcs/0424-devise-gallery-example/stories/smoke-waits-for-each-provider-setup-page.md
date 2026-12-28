---
title: "The Devise smoke test waits for each provider setup page it visits"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11968
claim: "2026-12-27T23:38:33Z"
assignee: "classic-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke-devise.mjs:214-217` visits `/oauth2-setup`, then `/openid-setup`, and waits after each for a `pre` with the text `@blazetrails/omniauth-`. Both pages have such a `pre`, and `visit` only starts the navigation. So the second wait can be met by the `/oauth2-setup` document still on screen.

The loop can then finish without `/openid-setup` having rendered, and the smoke test still prints "the provider setup pages open". The check after it, that neither package was fetched, can also run before that page has loaded, so it can miss a fetch.

Found while fixing red-95b722d8 (trails#11946), a red `main` caused by a missing wait of the same kind further down the file. This one did not cause that red: it can pass wrongly, not fail.

The two views are `examples/devise-gallery/app/views/provider-setups/oauth2.html.tse` and `openid.html.tse`. There is no Rails counterpart.

## Acceptance criteria

- Each pass of the loop waits for text that only the page it visited shows, such as `@blazetrails/omniauth-${name}` in the `pre`.
- The smoke test fails if `/openid-setup` does not render.
- The check that neither package was fetched runs after both pages have rendered.
