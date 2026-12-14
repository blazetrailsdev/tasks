---
title: "Playground: a tree re-render can lose a file click, so Delete removes the previously open file"
status: done
updated: 2026-12-14
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11415
claim: "2026-12-14T01:07:34Z"
assignee: "mariadb-schema-test-reads-test-db-in-a-shared-fork"
blocked-by: null
closed-reason: null
---

## Context

System Tests (chromium) failed once on trails#11391 (run 49077108738, job 150963652087, commit ef4cb1932) in `playground:smoke`. The job passed on the rebased commit (run 49110749463) and in 19 other recent runs. That PR touched no playground code.

`packages/website/playground/scripts/smoke.mjs:600-605` clicks `smoke-helper.ts` in the tree, clicks `#delete-file`, confirms, then waits for `smoke-helper.ts` to leave the tree. It timed out after 30s: the file was still listed. The app's next request answered 404 with `ActionController::RoutingError (uninitialized constant PostsController)`.

So the app most likely deleted `posts-controller.ts`, the file opened just before (`smoke.mjs:598`), and not `smoke-helper.ts`. `$("delete-file").onclick` (`packages/website/playground/src/host/main.ts:661`) acts on `current`, which only `open()` changes (`main.ts:365`).

Likely cause, not reproduced: the click on the tree was lost. `renderTree()` (`main.ts:317`) calls `tree.replaceChildren()` and builds a new `<button>` per file. `mirror()`, run on every `host:write` reply, and the `schema` and `problems` messages all call it. The step before types into `posts-controller.ts`, so a write reply can arrive between mouse-down and mouse-up on the tree; the button is then detached, no `click` fires on it, and `current` stays the old file.

A user can hit the same thing: click a file just after an edit, press Delete, and the dialog offers the wrong file. Rename (`main.ts:653`) also acts on `current`.

Not a duplicate of `playground-smoke-add-comment-errors-timeout-flake` or `playground-generate-dialog-smoke-race`, which are other steps.

## Acceptance criteria

- [ ] Reproduce the lost click, for example by calling `renderTree()` between mouse-down and mouse-up on a tree file, or name the real cause if it is something else.
- [ ] A click on a tree file opens that file even when the tree re-renders during the click. Fix it in `main.ts` (keep the existing buttons across renders, or delegate from `#tree`), not with a retry or a longer wait in `smoke.mjs`.
- [ ] A regression check fails without the fix.
