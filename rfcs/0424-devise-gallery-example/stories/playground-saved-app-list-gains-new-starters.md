---
title: "Playground: a saved app list gains starters that ship later"
status: ready
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery-playground
packages: ["browser-runtime", "website"]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`withApps` in `packages/browser-runtime/lib/sqlite-worker.ts:120-146` adds the starters to the saved app list only when it
creates the `apps` table. The list stays in the browser, so a starter that ships later never reaches it. A visitor who
opened the playground on blazetrails.dev before the Devise gallery shipped (trails#11898, 2026-12-26) has no gallery in the
app menu. A PR preview is a new origin with no saved list, so it shows every starter, and so does CI's fresh browser.

Found by reading the code, after a report that the gallery shows in previews only. The first step is a failing test.

Two ways around it work today: `/playground/#app=devise`, which adds the row (`open`, `:318-328`), and "New app…".

`remove` deletes the row, so a missing starter may be one the visitor deleted. The list has to record which starters it has
offered. Lists saved before this change have no such record.

## Acceptance criteria

- [ ] A list saved without a starter gains it the next time the playground opens, with its title, and without opening
      that app or fetching its image.
- [ ] The visitor's other apps, their names, files and databases are unchanged.
- [ ] A starter deleted after this change does not come back on reload, or when another starter ships.
- [ ] For a list with no record, `blog`, `bookshelf` and `chat` count as already offered, so a deleted one stays deleted.
      `devise` is added if missing. Someone who had deleted it sees it once more, and can delete it for good.
- [ ] A starter marked `listed: false`, such as `new`, is not added.
- [ ] An app the visitor made whose id matches a new starter's is left alone.
- [ ] Two tabs opening at once add a starter once.
- [ ] Tests start from a saved list in today's format, in
      `packages/website/playground/test/app-image.trails.test.ts` or beside it, and fail without the change.
- [ ] The playground smoke test opens a list saved without the gallery and finds it in the app menu.
