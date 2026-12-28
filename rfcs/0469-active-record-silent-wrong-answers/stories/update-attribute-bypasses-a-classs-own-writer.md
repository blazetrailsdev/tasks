---
title: "update-attribute-bypasses-a-classs-own-writer"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

Rails' `update_attribute` and `update_attribute!` assign with `public_send("#{name}=", value)` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/persistence.rb:532-538`, `:554-560`).

trails' `updateAttribute` and `updateAttributeBang` (`packages/activerecord/lib/persistence.ts:546-566`) write `this[name] = value`. That runs the generated accessor, so a class's own `name=` or async `setName` writer is skipped and its promise is never awaited. `update` / `updateBang` in the same file (`:475-496`) dispatch through `assignAttributes` inside `capturingAssignment` and await the result.

One known case: `ActionText::RichText` defines `"body="` (`packages/actiontext/lib/rich-text.ts`, trails#11441), which loads the serialized body after it is assigned. `richText.updateAttribute("body", html)` bypasses it. Found in review of trails#11441.

## Acceptance criteria

- `updateAttribute` and `updateAttributeBang` reach the writer `public_send("#{name}=")` would reach, and await it before saving.
- A non-column accessor still works ("update attribute" and "update attribute!" in `persistence.test.ts` pass unchanged).
- A test covers `richText.updateAttribute("body", html)` and fails on the current code.
