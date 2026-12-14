---
title: "tse-views-cannot-reference-app-constants"
status: draft
updated: 2026-12-10
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["tse-compiler"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A `.tse` view cannot name an application constant. `compileJs` (trails `packages/tse-compiler/lib/emit-js.ts:26`) emits a function body with no import preamble, and the template language has no import form, so a view sees only `this` and its locals.

Rails views read constants straight off autoload: `RfcProgress::BACKLOG_FINISHED_SHOWN` in an ERB view works. trailmap#264 needed exactly that in `app/views/rfc-pages/show.html.tse` and had to copy the constant onto the controller (`readonly backlogShown = BACKLOG_FINISHED_SHOWN` in trailmap `app/controllers/rfc-pages-controller.ts`) so the view could print it. The Rails twin reads the constant directly.

Expected: a template can reference an app module's export, through an import directive at the top of the `.tse` that the compiler hoists into the emitted module, or by resolving it through the app's autoload registry as Rails does.

## Acceptance criteria

- tse-compiler compiles a template that references an imported constant, with a test.
- trailmap deletes `backlogShown` from `RfcPagesController` once a trails alpha ships it.
