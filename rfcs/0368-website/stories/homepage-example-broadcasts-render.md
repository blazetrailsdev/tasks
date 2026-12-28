---
title: "Give the homepage example's Turbo broadcasts a partial and a target"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps:
  - turbo-broadcasts-to-awaits-its-stream
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/homepage/app/models/post.ts` calls `this.broadcastsTo("author")`. The homepage shows that model and says "Turbo Streams for live updates", but the example has nothing to broadcast. With no rendering options the job renders the record's `toPartialPath`, `posts/_post` (`packages/turbo/lib/app/models/concerns/turbo/broadcastable.ts:458`; `vendor/turbo-rails/v2.0.23/app/models/concerns/turbo/broadcastable.rb:531`). `examples/homepage/app/views/posts/` has only `_byline` and `show`. The `<article>` in `show.html.tse` has no `id`, so a replace has no target either.

The scratch run for trails#11983 saw `Turbo::Streams::ActionBroadcastJob` enqueued with `partial: "posts/post"` and never performed it.

`PostsController#setPost` does not load `author`, so `publish` also depends on `turbo-broadcasts-to-awaits-its-stream`.

## Acceptance criteria

- `posts/_post.html.tse` holds the article, with `domId(post)` as its `id`, and `show` renders it.
- `packages/website/src/routes/+page.server.ts`'s view excerpt still shows a real template with the Turbo stream tag, and the site builds.
- With the jobs performed, creating a post broadcasts an append and publishing it broadcasts a replace whose target is on the show page, both on the stream `show` subscribes to. The check from `homepage-example-request-smoke-in-ci` asserts this if it exists by then.
