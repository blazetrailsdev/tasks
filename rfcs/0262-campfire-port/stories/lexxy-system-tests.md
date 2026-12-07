---
title: "lexxy-system-tests"
status: in-progress
updated: 2026-12-07
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11231
claim: "2026-12-07T15:58:39Z"
assignee: "lexxy-system-tests"
blocked-by: null
closed-reason: null
---

## Context

`packages/lexxy` is enrolled in parity (lexxy-parity-enrollment) with
parity:api at 24/24. parity:test reads 9/74: the 9 non-system tests
(`test/actiontext/blob_test.rb`, `test/helpers/action_text_tag_test.rb`,
`test/helpers/lexxy/tag_helper_test.rb`) are ported against a dummy app at
`packages/lexxy/test/dummy` (posts, people, rich texts). The other 65 are
browser system tests under `vendor/lexxy/v0.9.24/test/system/` (20 files, incl.
`system/trix/`), built on `ApplicationSystemTestCase` and the gem's
`test/test_helpers/` (`EditorHelper`, `FocusHelper`, `HtmlHelper`,
`ToolbarHelper`, `TrixHelper`).

They need what the dummy does not have yet:

- the gem's dummy controllers and views (`test/dummy/app/controllers/*.rb`,
  `test/dummy/app/views/{posts,people,groups,sandbox,trix_posts,demo_contents}`)
  and routes (`test/dummy/config/routes.rb`, incl. `mount Lexxy::Engine`);
- the browser editor (`@37signals/lexxy`) and Trix served to the page through
  Vite, as `packages/actiontext/test/application-system-test-case.ts` serves
  Trix (CLAUDE.md, "System testing runs on Vitest");
- the test helpers above, ported beside the tests.

## Acceptance criteria

- The 65 system tests are ported under `packages/lexxy/test/system/` on
  Vitest + Playwright, with the gem's test names, and pass in the AR lanes.
- `pnpm parity:test --package lexxy` reads 74/74.
