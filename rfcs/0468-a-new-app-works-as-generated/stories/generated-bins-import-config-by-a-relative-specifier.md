---
title: "generated-bins-import-config-by-a-relative-specifier"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:07Z"
assignee: "generated-bins-import-config-by-a-relative-specifier"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/generators/trails/app/templates/bin/trails.tt:11` (as
merged in trails#11524) is
``await import(join(import.meta.dirname, `../config/boot${ext}`))``. An absolute
path is not a valid ESM specifier on Windows: Node raises
`ERR_UNSUPPORTED_ESM_URL_SCHEME` for `C:\...`. Rails is
`require_relative "../config/boot"`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/bin/rails.tt:2`),
a relative load. `bin/ci.tt:4-18` beside it has the same shape for
`../config/boot` and `../config/ci`.

Raised in the last review of trails#11524, which merged before the fix was
pushed. The one-line fix to `bin/trails.tt` passed the app-generator, boot,
initializers and credentials tests locally.

## Acceptance criteria

- `bin/trails.tt` imports `../config/boot` by a relative specifier
  (``await import(`../config/boot${ext}`)``).
- `bin/ci.tt` imports `../config/boot` and `../config/ci` the same way.
- The app-generator tests pass, and a generated app's `bin/trails` and `bin/ci`
  still run.
