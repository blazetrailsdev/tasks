---
title: "Playground Routes page opens in every app and fits narrow screens"
status: draft
updated: 2027-01-01
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 125
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Reported by the operator after trails#12180: pressing **Routes** in the playground's Chat app answers `No route matches [GET] "/trails/info/routes"`, and the page is unreadable on phones and narrow panes. #12180 merged before this work was pushed to it.

- `packages/trailties/lib/application/finisher.ts:250` draws `/trails/info/*` in development only, as Rails does (`vendor/rails/v8.1.4.1/railties/lib/rails/application/finisher.rb:141`). Chat and the Devise gallery boot in the `playground` environment (`packages/browser-runtime/lib/host.ts`), so they have neither the routes nor source locations (`packages/trailties/lib/trailties/action-dispatch.ts:153`, Rails `action_dispatch/railtie.rb:90`). Both framework files are faithful and stay as they are.
- The page's table (`packages/actionpack/lib/action-dispatch/middleware/templates/routes/_table.html.tse`) has five fixed columns, as in Rails, so a narrow preview breaks words every few letters. The template stays faithful too.

The work is written, on the pushed branch `playground-routes-page` (commit `6501388250`, one commit on main at `673dbb88d8`, about 125 lines, no PR yet):

- `packages/browser-runtime/lib/main.ts`: `drawInfoRoutes`, an `after_initialize` hook, prepends the info routes and turns on `Mapper.routeSourceLocations` outside development.
- `packages/website/playground/src/host/routes-page.css` and `showRoutes` in `src/host/main.ts` stack each route as a card in panes up to 900px wide.
- `scripts/smoke.mjs` and `scripts/smoke-devise.mjs` check both.

Typecheck and lint pass. The full Chromium smoke passes on the production bundle. On the dev server it timed out at the new Devise gallery routes check, seconds after the worktree's branch was switched under the running server, which is the likely cause but is not confirmed. Firefox and WebKit have not run on it.

## Acceptance criteria

- [ ] A PR opens from `playground-routes-page`, rebased on main
- [ ] The Routes button lists the routes in Chat, the Devise gallery, Blog and Bookshelf
- [ ] At phone width the routes page does not squeeze its columns or scroll sideways
- [ ] A share guest still gets 403 for `/trails/info/*`
- [ ] The full playground smoke passes on the dev server, and in CI's Chromium, Firefox and WebKit
