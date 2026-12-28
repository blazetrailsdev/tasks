---
title: "rich-text-model-not-seated-when-actiontext-loads"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T17:46:21Z"
assignee: "activestorage-boot-loads-only-configured-services"
blocked-by: null
closed-reason: null
---

## Context

`ActionText::RichText` is an engine model
(`vendor/rails/v8.1.4.1/actiontext/app/models/action_text/rich_text.rb`), which
Zeitwerk autoloads on first reference. trails seats it on its namespace only when
`packages/actiontext/lib/rich-text.ts` is evaluated (`ActionText.RichText = RichText`,
`rich-text.ts:102`). Neither the package entry (`packages/actiontext/lib/index.ts`)
nor the engine (`packages/actiontext/lib/engine.ts`) imports it, and
`action-text.ts:115-127` lists no `autoload("RichText")`. So with ActionText
loaded and `rich-text.ts` never imported, `TopLevel.ActionText.RichText` is
`undefined`.

Reached by actionpack's rescue templates
(`packages/actionpack/lib/action-dispatch/middleware/templates/rescues/invalid_statement.{html,text}.tse`,
porting `invalid_statement.html.erb:14` / `.text.erb:7`, which read
`ActionText::RichText.table_name`): the error page raises `TypeError` where
Rails autoloads the model. `has_rich_text`'s `class_name: "ActionText::RichText"`
constantize walk hits the same unset seat. Surfaced by trails#11485.

## Acceptance criteria

- [ ] `ActionText::RichText` (and `EncryptedRichText`) is seated whenever
      ActionText is loaded by a booted app, as the engine's `app/models` are in
      Rails, without a guard at the read sites.
- [ ] A test boots ActionText without importing `rich-text.ts` directly and reads
      `ActionText.RichText.tableName`.
