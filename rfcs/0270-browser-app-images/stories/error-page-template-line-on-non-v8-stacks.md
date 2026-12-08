---
title: "Error page shows the template line on WebKit and Firefox (non-V8 stack frames)"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11255
claim: "2026-12-08T11:49:55Z"
assignee: "error-page-template-line-on-non-v8-stacks"
blocked-by: null
closed-reason: null
---

## Context

trails#11227 maps compiled `.tse` frames back to template lines in the playground (`templateStack`, `packages/trails-tsc/lib/plugins/tse.ts`), so `ActionView::Template::Error#line_number` (`vendor/rails/v8.0.5.2/actionview/lib/action_view/template/error.rb`) answers the template line and the rescues page shows "where line #N raised" plus the source extract.

That only works on Chromium. `excBacktraceLocations` (`packages/ruby-compat/lib/backtrace-location.ts:89-99`) keeps only V8 `at …` frames, so on WebKit and Firefox the backtrace is empty (CLAUDE.md, "Runtime facts Node does not expose", "A non-V8 stack") and the page still reads "where line # raised". Those engines' stacks do carry `name@url:line:col` frames, including the `sourceURL` a `new Function` template uses. The playground smoke gates its error-page line assertions to Chromium (`packages/website/playground/scripts/smoke.mjs`).

## Acceptance criteria

- [ ] `Location` parses SpiderMonkey/JavaScriptCore `name@url:line:col` frames, and `excBacktraceLocations` keeps them, so `Exception#backtrace` is non-empty on those engines.
- [ ] `templateStack`'s rewrite applies to those frames too: check that WebKit and Firefox report `new Function` `sourceURL` line numbers with the same header offset as V8, and correct for it if not.
- [ ] The playground smoke asserts "where line #1 raised" and the source extract on webkit and firefox as well, with the Chromium-only gate removed.
- [ ] The CLAUDE.md "A non-V8 stack" bullet is updated to match.
