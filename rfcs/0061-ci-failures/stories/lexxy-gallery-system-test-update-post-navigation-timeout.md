---
title: "lexxy-gallery-system-test-update-post-navigation-timeout"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11364
claim: "2026-12-11T23:12:37Z"
assignee: "lexxy-gallery-system-test-update-post-navigation-timeout"
blocked-by: null
closed-reason: null
---

## Context

On trails#11293 (a tooling-only PR: lint config, tsconfig includes, the playground workflow), System Tests (chromium) failed once in `packages/lexxy/test/system/gallery.system.test.ts`, "GalleryTest > uploading multiple images creates a gallery", at `:43`:

```text
await page.getByRole("button", { name: "Update Post" }).click();
await page.waitForURL(t.postUrl(await fx.posts("empty")));
TimeoutError: page.waitForURL: Timeout 30000ms exceeded.
waiting for navigation to "http://lexxy.localhost:5174/posts/684146117" until "load"
```

It was the only failure of 106 system tests (run 48336242578, job 148418590609). Earlier in the same log, under `packages/actiontext/test/system/rich-text-editor.system.test.ts`, the dev server printed `[vite] Internal server error: SQLite3::ConstraintException: FOREIGN KEY constraint failed` (raised through `packages/sqlite3/lib/statement.ts:235` `Statement.step`). Whether that error is connected to the gallery timeout was not established. Nothing in the PR's diff touches lexxy, actiontext, activestorage or sqlite3.

The Rails test is `vendor/lexxy` `test/system/gallery_test.rb` ("uploading multiple images creates a gallery").

## Acceptance criteria

- Establish why the update form's submit did not navigate to the post within 30s: an upload still in flight when "Update Post" is clicked, a server error on the `PATCH`, or the foreign-key failure above leaking from a sibling test's data.
- Fix the cause in the port or the test's waits, keeping the test name and its assertions as Rails has them. Do not lengthen the timeout as the fix.
- If the `FOREIGN KEY constraint failed` error in the rich-text-editor test is a separate defect, file it separately with its own trace.
