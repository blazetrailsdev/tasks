---
title: "devise-install-readme-flash-snippet-needs-await"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: null
packages:
  - "devise"
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12088
claim: "2026-12-30T21:17:32Z"
assignee: "devise-install-readme-flash-snippet-needs-await"
blocked-by: null
closed-reason: null
---

## Context

`devise:install`'s README (`packages/devise/lib/generators/templates/README`,
step 3) tells the user to add

    <p class="notice"><%= notice %></p>
    <p class="alert"><%= alert %></p>

to the layout. In trails `addFlashTypes` defines `notice` / `alert` as async
getters (`packages/actionpack/lib/action-controller/metal/flash.ts:47-56`),
so that snippet renders `[object Promise]`. The working spelling is
`<%= await notice %>` (`examples/twitter-clone/app/views/layouts/application.html.tse`).
Upstream: `vendor/devise/v5.0.4/lib/generators/templates/README`.

The `await` is a lasting trails difference, not a workaround: a flash type is
an async getter because the request's flash is read asynchronously
(`packages/actionpack/lib/action-controller/metal/flash.ts:47-56`), so the example's layout keeps `<%= await notice %>`. Only the
generator's documentation is wrong.

## Acceptance criteria

- The README snippet is the spelling that renders the flash in trails, and a
  generator test pins it.
