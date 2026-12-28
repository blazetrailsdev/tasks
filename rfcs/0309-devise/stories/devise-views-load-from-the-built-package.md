---
title: "devise-views-load-from-the-built-package"
status: closed
updated: 2026-12-28
rfc: "0309-devise"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 1ed6a286ce, 2026-12-27): devise, devise-invitable and devise-security build and publish .trails beside app; devise-passwordless ships no .tse views. Ran an app made with trails new and Devise, with no devise:views: GET /users/sign-in answers 200 with the form in an integration test, development and production. Leftover: no test runs a generated app without devise:views."
---

## Context

An app that runs Devise from its built package cannot render Devise's own views. A refused sign-in that renders `devise/sessions/new` raises:

`LoadError: cannot load such file -- packages/devise/.trails/views/devise/sessions/new.html.tse.js`

- The engine root is the package root, not `dist` (`Engine.findRoot`, `packages/trailties/lib/engine.ts:184-206`), so the view found is `packages/devise/app/views/devise/sessions/new.html.tse`.
- The template compiler looks for the compiled module in `<root>/.trails/views/` (`packages/actionview/lib/template.ts:75-93`).
- `build:templates` in `packages/devise/package.json` writes the compiled modules to `packages/devise/dist/.trails/views/`, and nothing writes `packages/devise/.trails/`. The published package lists `dist` and `app` in `files`, so it has the same layout.

Seen in an app made with `trails new`, with Devise in its `dependencies`. `packages/devise-two-factor/test/generators/generated-app.trails.test.ts` runs `trails generate devise:views` first, which compiles the views as the app's own. Not checked: whether `trails server` in development compiles them, and whether devise-invitable, devise-security and devise-passwordless fail in the same way.

## Acceptance criteria

- [ ] In an app made with `trails new` and Devise, with no `devise:views`, `GET /users/sign-in` renders in the test and production environments.
- [ ] The other packages that ship views from an engine are checked, and fixed or given a story.
- [ ] A test drives a generated app.
