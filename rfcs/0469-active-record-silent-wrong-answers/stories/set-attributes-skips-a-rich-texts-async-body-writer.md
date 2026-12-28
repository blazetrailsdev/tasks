---
title: "set-attributes-skips-a-rich-texts-async-body-writer"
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

Rails has one writer for every assignment path: `_assign_attribute` is `public_send(:"#{k}=", v)` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_assignment.rb:67-69`).

`ActionText::RichText`'s `"body="` (`packages/actiontext/lib/rich-text.ts`, trails#11441) goes through the async `setBody`, which loads the serialized body, only when `this[assigningSynchronously] === false`. `assignAttributes` sets that inside `capturingAssignment` / `awaitingAssignment` (`update!`, `create!`). Two other paths leave the flag unset and do a plain property set, so the body is not loaded:

- `setAttributes` (`packages/activemodel/lib/attribute-assignment.ts`), as in `await richText.setAttributes({ body })`
- nested-attribute updates (`packages/activerecord/lib/nested-attributes.ts:140`, `:303`)

Saving a rich text whose body was not loaded raises `record.body.isPresent is not a function`. Found in review of trails#11441; it behaved this way before that PR.

An unset flag has to stay synchronous: `populateWithCurrentScopeAttributes` (`packages/activerecord/lib/scoping.ts:118`) and `Association#initializeAttributes` (`associations/association.ts:288`) call `_assignAttributes` directly and cannot await. Testing `!flag` instead broke `RichText.where({ body }).new()`.

## Acceptance criteria

- `await richText.setAttributes({ body })` and a nested-attributes update of `body` load the body, so the next save succeeds. Each has a test that fails on the current code.
- "assigns a scope's body synchronously" in `packages/actiontext/test/rich-text.trails.test.ts` still passes.
