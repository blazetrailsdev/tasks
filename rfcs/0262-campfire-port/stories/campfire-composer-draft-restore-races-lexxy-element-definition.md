---
title: "campfire-composer-draft-restore-races-lexxy-element-definition"
status: done
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10888
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ComposerTest` "an unsent message is kept as a draft while hopping between rooms"
(`vendor/campfire/v1.5.13/test/system/composer_test.rb`) fails in trails. The draft is saved
(`localStorage["composer-draft-<room id>"]`), but on returning to the room the composer stays empty.

`composer_controller.js#restoreDraft` (`examples/campfire/app/javascript/controllers/composer_controller.js:120-127`,
copied unchanged) sets `this.textTarget.value` when Stimulus connects the composer. Lexxy defines its
custom elements with `setTimeout(defineElements, 0)` (`@37signals/lexxy` 0.9.24,
`dist/lexxy.esm.js:11273`). Under Vite's single bundled entrypoint, Stimulus' DOMContentLoaded start
connects the composer before that timer fires, so `value` is written as an own property of the
not-yet-upgraded `<lexxy-editor>` and shadows the element's setter after the upgrade (verified: the
element has an own `value` holding the draft). Upstream's importmap loads modules separately and the
upgrade wins the race there.

## Acceptance criteria

- The composer restores its draft under the Vite build, by loading Lexxy's element definitions before
  Stimulus starts (an entrypoint or Vite-config change, keeping Campfire's own JS unchanged).
- The system test runs unskipped in `examples/campfire/test/system/composer.test.ts` and passes.
