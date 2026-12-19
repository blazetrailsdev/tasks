---
title: "Playground: build an example's database image by booting the app"
status: in-progress
updated: 2026-12-19
rfc: "0262-campfire-port"
cluster: campfire-app
packages: [website]
deps: [chat-seed-data, chat-boots-in-a-playground-tab]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11576
claim: "2026-12-19T16:45:56Z"
assignee: "chat-playground-assets"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Chat in the playground", records the operator's request and rulings of 2026-12-18.

`packages/website/playground/scripts/images.ts` builds each example's database image without booting the app. It migrates over a plain `sqlite3` connection, `import()`s each entry of `app/models` but not subdirectories (chat has `account/`, `message/`, `rooms/`, `user/` and more), runs `db/seeds.ts`, and packs only `app`, `config`, `db`, `config.ts` and `tsconfig.json`. A chat seed runs through callbacks, Action Text and Active Storage, which need a booted app, and needs `lib/`, the nested `packages/` and the seeded files in the image.

## Acceptance criteria

- [ ] The builder boots the app with `Trails.initialize()` under Node, in its `playground` environment when it has one (chat) and in `development` otherwise (blog, Bookshelf), with the database connection pointed at the image file through `sqlite3`, and runs `db/seeds.ts` in it
- [ ] It packs every directory the app needs to boot in a tab, `lib/` and `packages/` included
- [ ] Files the seed stores through Active Storage go into the image at the path the `playground` storage service reads them from, and show in the tab
- [ ] The blog and Bookshelf images are built the same way and are unchanged in content: same tables and rows
- [ ] The chat image is built in CI with the playground build, and a failure in the seed fails the build
