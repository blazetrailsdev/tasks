---
title: "action-text-content-load-hook-fires-at-first-reference"
status: blocked
updated: 2026-12-30
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: "2026-12-11T13:12:32Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: "Operator decision, now narrowed: ratify the afterInitialize arm (packages/actiontext/lib/engine.ts:186-187) in packages/actiontext/CLAUDE.md, or name another firing point. Still unruled on main at b4d8ec47ce (2026-12-30). First-reference semantics look ruled out by packages/trailties/CLAUDE.md, 'A framework's load hooks have run by the end of boot' (trails adds no lazy loader). A module-eval run_load_hooks in content.ts still fires before to_prepare, which breaks lexxy's ordering."
closed-reason: null
---

## Context

Rails autoloads `ActionText::Content`, and the last line of `vendor/rails/v8.0.5.2/actiontext/lib/action_text/content.rb` runs `ActiveSupport.run_load_hooks :action_text_content, ActionText::Content` when the file is first loaded, with or without a booted application.

trails#11290 moved that call out of `packages/actiontext/lib/content.ts` into an `afterInitialize` block in `packages/actiontext/lib/engine.ts` (tagged `@inventedArm afterInitialize — PERMANENT`), so that an engine's `on_load(:action_text_content)` block runs after the application's `to_prepare` blocks, as lexxy needs (`vendor/lexxy/v0.9.24/lib/lexxy/engine.rb:53-55`). Two differences from Rails remain:

- Code that imports `@blazetrails/actiontext` without booting an engine never gets the hook. In Rails it fires at the first reference to `ActionText::Content`.
- In a booted app the hook fires at `after_initialize` even when nothing has referenced `Content`. In Rails with eager loading it fires during `eager_load!`, before `after_initialize`; without it, at first reference.

The `PERMANENT` receipt has no operator ruling or CLAUDE.md section behind it.

## Acceptance criteria

- The hook fires at the first reference to `ActionText::Content` (or at the engine's eager load), in a booted application and in a library import alike, and still after an application's `to_prepare` blocks; `packages/lexxy/test/sanitization-order.trails.test.ts` keeps passing.
- Or the operator rules the `afterInitialize` arm permanent, and the ruling is recorded in `packages/actiontext/CLAUDE.md` for the receipt to cite.

## Ruling (operator, 2027-01-01)

The `afterInitialize` arm in `packages/actiontext/lib/engine.ts` is permanent: the second acceptance criterion applies, and the first does not. What is left is to record this ruling in `packages/actiontext/CLAUDE.md` and have the `@inventedArm` receipt cite it.
