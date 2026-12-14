---
title: "electron-writebook-suite-and-first-seed-fail-on-main"
status: draft
updated: 2026-12-12
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found on trails e3c9e12604 while moving the example onto `vite build`
(`vite-build-electron-target`). None depends on that change: each test fails
the same way with the change reversed, and the seed output is identical from
the source entry and the built one.

- `test/controllers/pages-controller.test.ts` "update",
  `test/controllers/pictures-controller.test.ts` "update picture" and "update caption",
  `test/integration/books.test.ts` "adds pages and sections, …" raise
  `ActionView::Template::Error: no implicit conversion of Promise into String`
  (`OutputBuffer.append`, `packages/actionview/lib/buffers.ts:274`) from
  `app/views/leaves/_edit-footer.html.tse:3`, where `form.button(null, …, block)` is
  not awaited.
- `test/system/edit-page.system.test.ts` "edit page" waits for `house-md` and times out; the
  edit page renders the same partial.
- `test/lib/redis-cache-store.test.ts` calls `Trails.cache.redis.use(...)`, which raises
  `Trails.cache.redis.use is not a function`.
- On a fresh development database, `DatabaseTasks.prepareAll()` logs, per demo book,
  "can't write unknown attribute `key`" and "unknown attribute 'record_id' for Markdown", so the
  seeded books are skipped. A later launch is silent.

## Acceptance criteria

- [ ] `pnpm test` and `pnpm test:system` pass in `examples/electron-writebook`.
- [ ] A first launch on an empty database seeds the demo books with no "unknown attribute" line.
- [ ] An `actionview` / `activerecord` cause is fixed in that package, with a test there.
