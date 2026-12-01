---
title: "ruby-compat's own tests stop building Module carriers"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: capstone
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/test` holds 91 `new Module(` sites, about 40 of them in `include.test.ts`, and `packages/actionview/test` one. `test-files-drop-ruby-compat-module` (RFC 0197) is done and covered the other packages.

Some of these test the carrier itself and are deleted with it; the rest test `include()` / `extend()` / `prepend()` behaviour that a plain-object or class module must keep.

## Acceptance criteria

- [ ] Each test is rewritten onto a plain-object or class module, or deleted because it asserts carrier-only behaviour; the PR body lists the deleted ones with the reason.
- [ ] No test name that `parity:test` matches is renamed.
- [ ] No `new Module(` is left under `packages/*/test`.
