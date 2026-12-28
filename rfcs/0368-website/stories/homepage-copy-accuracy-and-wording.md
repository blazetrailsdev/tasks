---
title: "Tighten the homepage copy and the example's names"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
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

Copy findings from a browser review of trails#11983, in `packages/website/src/routes/+page.svelte` and `+page.server.ts`, and in the example the page shows.

- `NotifyFollowersJob` emails only the post's author (`examples/homepage/app/mailers/post-mailer.ts`), and `PostsController#create` says "Post published." although only `publish` sets that status.
- "95% of the way up." measures upstream tests, not the whole project. Suggested: "95% of the tests, ported.", then "{matched} of the {total} upstream tests we compare, from Rails and the gems around it, are ported and running." and "Tests we have ruled out are not counted."
- "Off the browser: …" names Trailmap without a link. Suggested: "Outside the browser: Bookshelf, a desktop port of 37signals' Writebook, and examples for Cloudflare Workers and AWS Lambda."
- Shorter wording suggested for: "See every ported gem", "Misspell a method in the action that publishes a post …", "You could have written this yourself. That is the point: …", "One file lists every URL, where an Express app would …", and "You await the query."

## Acceptance criteria

- The job's name matches whom it emails, and the create notice does not claim the post is published. `check:hero` and `check:openapi` pass.
- The tests heading says it counts tests.
- Trailmap is linked or not named.
- Each remaining suggestion is applied, or declined by the operator in this story.
