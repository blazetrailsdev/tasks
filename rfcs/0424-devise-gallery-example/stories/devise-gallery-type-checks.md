---
title: "devise-gallery: build with type checking on, and show no problems in the playground's editor"
status: in-progress
updated: 2026-12-31
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["website"]
deps:
  - devise-extension-modules-have-public-types
  - devise-view-helpers-untyped-in-app-views
  - devise-per-mapping-helpers-untyped
  - devise-gallery-playground-smoke
  - devise-passwordless-module-has-public-types
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12097
claim: "2026-12-31T00:15:55Z"
assignee: "devise-gallery-type-checks"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. Until this lands the gallery follows `examples/twitter-clone`: `trails
build --no-check`, and `declare` lines for what Devise adds. The playground checks an open
app with its own scope rules (`packages/website/playground/src/host/type-check.ts`), and
learns route helpers from the running app through the `booted` message.

## Acceptance criteria

- [ ] `package.json` has no `--no-check`, and a `typecheck` script, so
      `pnpm examples:typecheck` covers the app.
- [ ] No model or controller has a hand-written `declare` for a member that Devise or a
      plugin adds, except a class member typed as `declare static x:
Devise.Models.M.ClassMethods["x"]`: a class cannot merge statics from an interface.
      `model-type-plugin-registers-gem-class-macros` removes those (narrowed while
      implementing, trails#12097).
- [ ] The playground's editor shows no problems in the unedited app, and the smoke test
      asserts it.
- [ ] The editor still marks a misspelled Devise helper as a problem.
