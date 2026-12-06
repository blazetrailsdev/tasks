---
title: "Native-form orphan scan covers members and has a fixture test"
status: in-progress
updated: 2026-12-06
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11176
claim: "2026-12-06T00:55:05Z"
assignee: "ruby-compat-native-form-orphan-scan-members-and-test"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/ruby-compat-native-forms.ts` `exportedForms()` (trails#11166) raises on a `@nativeForm` form tag that writes no row. This is the `ORPHANED` path. It scans only top-level function and variable statements of `packages/ruby-compat/lib/**/*.ts`. A form tag on a class or object member is skipped silently, and the throw has no test, because the generator reads fixed `LIB` / `INDEX` paths.

## Acceptance criteria

- The orphan scan also reports a form tag on a class or object member that writes no row.
- `nativeFormFiles()` takes an optional lib root, or an equivalent seam, so a fixture test pins the `ORPHANED` throw and the untagged list.
