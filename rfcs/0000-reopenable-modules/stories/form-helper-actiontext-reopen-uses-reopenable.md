---
title: "actionview/actiontext: FormHelper and FormBuilder reopen through reopenable"
status: draft
updated: 2026-12-04
rfc: "0000-reopenable-modules"
cluster: convergence
packages: ["actionview", "actiontext"]
deps: [ruby-compat-define-method-writes-through-to-includers]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`FormHelper._includers` and its `included` hook (`packages/actionview/lib/helpers/form-helper.ts:1122-1140`)
and ActionText's loop (`packages/actiontext/lib/app/helpers/action-text/tag-helper.ts:174-191`,
`actiontext/app/helpers/action_text/tag_helper.rb`). The hook records a
re-including subclass, so the write-through can shadow a superclass override.

## Acceptance criteria

- [ ] `FormHelper` and `FormBuilder` carry the reopenable mark; `_includers` and the hook are deleted.
- [ ] ActionText defines `richTextarea` / `richTextArea` with `rbModDefineMethod`; the loop is deleted.
- [ ] actiontext's tag-helper tests pass unchanged.
