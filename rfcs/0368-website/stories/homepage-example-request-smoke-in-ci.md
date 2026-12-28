---
title: "Run the homepage example's create, job, email and show in CI"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

CI type-checks `examples/homepage` and runs `check:hero` and `check:openapi`, but nothing sends it a request. trails#11983 ran it in a scratch copy and found that `PostsController#create` (`examples/homepage/app/controllers/posts-controller.ts`) never saved a post, that the mailer had no From address, and that `app/views/posts/show.html.tse` read associations before they were loaded. All of it type-checked, and the homepage and `/loves-rails` present this code as working.

The app ships no schema and is not meant to be served (`examples/homepage/README.md`). The scratch run created the tables on in-memory SQLite, ran the Action Text and Active Storage migrations, reloaded the schema cache, added a login route, turned on Active Storage's routes, turned off CSRF protection, and sent requests through `Trails.application.call`.

It also had to import `@blazetrails/actiontext/rich-text` by hand. Without that, saving a post raised `Missing model class ActionText::RichText for the Post#richTextBody association` (`packages/activerecord/lib/reflection.ts:921`). Whether that is a gap in trails or only in how the script booted the app is not established.

## Acceptance criteria

- A check in the CI Website job signs in, creates a post through `POST /posts`, and asserts the saved author, the redirect, the job having run and the delivered email.
- It asserts that a blank title returns 422 with the errors, and that `GET /posts/:id` renders with and without a cover image.
- It fails when `create` stops setting the author.
- The `RichText` import is either shown to be unnecessary in a normally booted app, or the gap is filed as its own story.
