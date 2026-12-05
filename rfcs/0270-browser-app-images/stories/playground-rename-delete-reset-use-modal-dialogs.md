---
title: "Playground Rename, Delete and Reset use the modal dialog, not prompt/confirm"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11124
claim: "2026-12-04T23:26:25Z"
assignee: "playground-lazy-example-sources"
blocked-by: null
closed-reason: null
---

## Context

trails#11103 moved New app and Duplicate into the shared `.modal` dialog
(`packages/website/playground/index.html` `#app-dialog`,
`src/host/main.ts` `askForApp`), but the app menu's Rename… and Delete app…
still use `prompt()` / `confirm()` (`main.ts`, `#rename-app` / `#delete-app`
handlers), as do Reset files and Reset database. Native prompts don't match
the playground's styling and block the page (Playwright on WebKit handles them
through `page.on("dialog")`).

## Acceptance criteria

- [ ] Rename… opens a `.modal` dialog with the name prefilled and selected
- [ ] Delete app…, Reset files and Reset database confirm in a `.modal`
      dialog whose destructive button is styled as danger
- [ ] `scripts/smoke.mjs` drives the dialogs instead of `page.once("dialog")`
