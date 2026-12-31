---
title: "paper-trail and Action Text register their model macros with trails-tsc"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: type-checker-integration
packages: ["paper-trail", "actiontext", "activerecord-cli"]
deps:
  ["model-type-plugin-registers-gem-class-macros", "type-tests-with-a-model-run-under-trails-tsc"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12115
claim: "2026-12-31T12:29:48Z"
assignee: "attached-one-keeps-the-overloads-it-delegates"
blocked-by: null
closed-reason: null
---

## Context

`this.hasPaperTrail()` type-checks, because `packages/paper-trail/lib/has-paper-trail.ts` declares it on `Base`. What it adds to the model does not: `post.versions` and `post.paperTrail` are errors under `trails-tsc` (run on 2026-12-28). The package exports a `PaperTrailModel` interface that an app must merge by hand.

`model-type-plugin-registers-gem-class-macros` (RFC 0424) lets a package register its macros with a `trails.modelMacros` entry in `package.json`, and moves Devise and Active Storage to it. A registration receives literal strings and options, and returns interfaces, named members or both. `hasRichText("body")` needs named members, and `hasPaperTrail({ versions: … })` needs both. Action Text's `hasRichText` stays hard-coded in `walker.ts`.

## Acceptance criteria

- `paper-trail` registers `hasPaperTrail`. A model that calls it has the members of `PaperTrailModel`, under the names its `versions` and `version` options give when those are literals.
- `actiontext` registers `hasRichText`, and its case leaves `walker.ts`. The members it types today do not change.
- Each has a type test under `trails-tsc`: a member is typed, and a misspelled one is an error.
- The PR body lists any other package whose model macro creates members named by its arguments, with a story filed for each.
