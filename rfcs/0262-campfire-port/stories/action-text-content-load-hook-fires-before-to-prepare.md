---
title: "action-text-content-load-hook-fires-before-to-prepare"
status: in-progress
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11290
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: null
closed-reason: null
---

## Context

Rails loads `ActionText::Content` lazily, so `ActiveSupport.on_load(:action_text_content)` blocks run when the constant is first referenced, which is after an application's `config.to_prepare` blocks have run. trails runs `runLoadHooks("action_text_content", Content)` at the bottom of `packages/actiontext/lib/content.ts:258`, when the module is imported, so the hook has fired before any `to_prepare` block.

The lexxy gem depends on the Rails order. Its engine extends the sanitizer allow-list inside the load hook (`vendor/lexxy/v0.9.24/lib/lexxy/engine.rb:53-55`; trails: `packages/lexxy/lib/lexxy/engine.ts:85-91`), reading `sanitizer_allowed_tags`, which answers whatever the application's `to_prepare` assigned. The gem's dummy assigns a literal list in `to_prepare` (`vendor/lexxy/v0.9.24/test/dummy/config/initializers/action_text.rb:2-5`), and lexxy's hook then adds `table`, `mark`, `style` and the rest on top.

In trails the hook has already run, so the dummy's literal assignment would overwrite lexxy's list. `packages/lexxy/test/dummy/config/initializers/action-text.ts` therefore extends `ContentHelper.allowedTags ?? sanitizerClass.allowedTags` instead of assigning the gem's literal list (trails#11266). Any application that sets `ActionText::ContentHelper.allowed_tags` in `to_prepare` alongside lexxy hits the same thing.

## Acceptance criteria

- An `on_load(:action_text_content)` block registered by an engine runs after the application's `config.to_prepare` blocks, as in Rails, or the lexxy engine's allow-list extension is otherwise applied on top of a `to_prepare` assignment.
- `packages/lexxy/test/dummy/config/initializers/action-text.ts` assigns the gem's literal lists, line for line with `action_text.rb:2-5`, and the lexxy system tests (tables, ordered list numbering, color highlighter "after saving", mention round trip) still pass.
