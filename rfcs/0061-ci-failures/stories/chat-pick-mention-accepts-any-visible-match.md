---
title: "pickMention accepts any visible matching item, as campfire's pick_mention does"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

`pickMention` (`examples/chat/test/application-system-test-case.ts:175-184`) polls until EVERY visible `.lexxy-prompt-menu__item` contains the name, then presses Tab. Campfire's `pick_mention` (`vendor/campfire/v1.5.13/test/test_helpers/rich_text_editor_helper.rb:29-32`) is `assert_selector ".lexxy-prompt-menu__item", text: name`, which accepts ANY visible match, then sends Tab.

trails#11385 converged the visibility half and left this half.

What is known, from Lexxy 0.9.24 (`node_modules/@37signals/lexxy/dist/lexxy.esm.js`, `LexicalPromptElement`):

- Tab picks the first item, so an any-match check could pick the wrong person if the visible list is still unfiltered. Not reproduced: with frames delayed 300ms and 50ms timers delayed 800ms, the any-match form passed 6 of 6.
- The re-filter on `lexxy:change` is registered only once the menu is visible. If the filter is captured before typing ends, the list can stay unfiltered, and the every-match poll then times out. Raised in review of trails#11385; also not reproduced.

## Acceptance criteria

- `pickMention` is the Ruby body: wait for a visible `.lexxy-prompt-menu__item` containing the name, then press Tab.
- Both mention tests in `examples/chat/test/system/composer.test.ts` pass 20 consecutive runs under CPU load. If the any-match form picks the wrong item, fix that where it arises rather than by restoring the stricter check.
- No retry, sleep, skip or longer timeout, and no test renamed.
