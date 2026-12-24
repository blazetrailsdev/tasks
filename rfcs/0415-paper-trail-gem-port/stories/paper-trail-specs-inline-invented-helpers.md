---
title: "paper-trail-specs-inline-invented-helpers"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11824
claim: "2026-12-24T22:51:38Z"
assignee: "paper-trail-specs-inline-invented-helpers"
blocked-by: null
closed-reason: null
---

## Context

trails#11818 compared the paper_trail spec ports with the gem line by line and converged every difference in behavior. Eight files still wrap calls the gem writes in place in file-local helpers the gem does not have. Inlining them took that PR past its LOC ceiling (about 435 lines), so they are split out here. They change no behavior.

- `packages/paper-trail/test/models/widget.test.ts:26-35`: `lastVersion`, `reifyLast`, `toI`, `nameOf`, for `widget.versions.last`, `.reify`, `.to_i` and `.name` (`vendor/paper-trail/v17.0.1/spec/models/widget_spec.rb:11,32,57,121`).
- `packages/paper-trail/test/models/article.test.ts:14`: `lastVersion`, for `article.versions.last` (`spec/models/article_spec.rb:197-259`).
- `packages/paper-trail/test/models/person.test.ts:11,20`: `last` and `classes`, for `person.versions.last` and `.map(&:class)` (`spec/models/person_spec.rb:48,58,134,146`).
- `packages/paper-trail/test/models/callback-modifier.test.ts:16`: `reifiedLast`, for `modifier.versions.last.reify` (`spec/models/callback_modifier_spec.rb`).
- `packages/paper-trail/test/models/animal.test.ts:7`: `reifiedNames`, for `map { |v| v.reify.class.name }` (`spec/models/animal_spec.rb:39,43`).
- `packages/paper-trail/test/models/fruit.test.ts:6` and `vegetable.test.ts:9`: `items`, for `.map(&:item)` (`spec/models/fruit_spec.rb:30-50`, `spec/models/vegetable_spec.rb:18-38`).
- `packages/paper-trail/test/controllers/widgets-controller.test.ts:27-28`: `assignedWidget` and `lastVersion` (`spec/controllers/widgets_controller_spec.rb:16-18,60-73`).

`versions.map(&:item)` awaits each item, so it is `await Promise.all((await versions).map((version) => version.item))`. That form and the rest passed on SQLite, PostgreSQL and MariaDB when tried.

## Acceptance criteria

- The helpers above are gone, and each call is written where the gem writes it.
- Helpers that build a record asynchronously, hold a cast, or stand for a gem `let` / `def` stay.
- Test names are unchanged, and the files pass on SQLite, PostgreSQL and MariaDB.
- `pnpm parity:test` stays at 454/454 for `paper-trail`.
