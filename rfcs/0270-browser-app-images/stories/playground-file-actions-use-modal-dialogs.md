---
title: "Playground file actions (New, Rename, Delete file) use the modal dialog, not prompt/confirm/alert"
status: in-progress
updated: 2026-12-05
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11145
claim: "2026-12-05T09:29:09Z"
assignee: "playground-file-actions-use-modal-dialogs"
blocked-by: null
closed-reason: null
---

## Context

trails#11124 moved Rename (inline in the app button), Delete app, Reset files
and Reset database off native dialogs onto the playground's `.modal`
`#confirm-dialog` (`packages/website/playground/src/host/main.ts`
`askToConfirm`). The file pane still uses native dialogs: `askPath` (`prompt()`,
used by New file / Rename file / the generator's path prompt) and its
`alert()`s for an invalid or existing path, and Delete file's `confirm()` and
only-file `alert()`. `scripts/smoke.mjs` still drives these through
`page.once("dialog")` (smoke-helper.ts creation, `/config/cable.ts`, Delete
file).

## Acceptance criteria

- [ ] New file / Rename file ask for the path in a `.modal` dialog (prefilled,
      selected), showing invalid/existing-path errors inline instead of `alert()`
- [ ] Delete file confirms through `askToConfirm` (danger button); the
      only-file case disables the button instead of alerting
- [ ] No `prompt()` / `confirm()` / `alert()` remains in `src/host/main.ts`
- [ ] `scripts/smoke.mjs` has no `page.once("dialog")`; `pnpm playground:smoke`
      passes on chromium and webkit
