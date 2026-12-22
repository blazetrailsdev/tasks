---
title: "trailties test setup creates self-referencing links inside packages/"
status: draft
updated: 2026-12-22
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/support/isolation/global-setup.ts:83-97` links each `@blazetrails/*` package and each bin into the app template with `FileUtils.lnSfAsync(target, File.join(appTemplatePath, "node_modules", name))`. When that path is already a link to a directory, `ln -sf` follows it and creates the new link inside the directory. So a setup that runs over an existing template writes `packages/<name>/<name>`, a link to itself, into the real source tree.

Confirmed for the helper: calling `lnSfAsync(pkg, link)` twice leaves `pkg/pkg`. This matches Ruby's `FileUtils.ln_sf`, so the helper is right and the caller is wrong. Thirteen such links were found under `packages/` in the trails#11710 worktree after repeated and concurrent trailties runs, and concurrent runs also failed with "No test files found". That global setup made those links was inferred from the code, not traced.

`global-setup.ts:62-65` (`tmp/node_modules`) and `packages/trailties/test/support/plugin-helpers.ts:35-44` use the same call. Rails builds its template in `vendor/rails/v8.1.4.1/railties/test/isolation/abstract_unit.rb`.

## Acceptance criteria

- Running a trailties test file twice in one worktree, and running two trailties files in two processes at once, leaves no link under `packages/*/`.
- Every link the setup makes into a framework package replaces an existing link instead of following it.
- `FileUtils.lnSf` keeps Ruby's behavior.
