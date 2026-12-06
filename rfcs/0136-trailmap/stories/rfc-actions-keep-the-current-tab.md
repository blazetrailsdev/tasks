---
title: "RFC page: actions (and story action buttons) keep the current tab instead of dropping back to README"
status: done
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#256
claim: "2026-12-06T13:24:08Z"
assignee: "example-app-typecheck-without-skiplibcheck"
blocked-by: null
closed-reason: null
---

## Context

Reported by the user: on an RFC show page (`app/views/rfc-pages/show.html.tse`,
actions wired in `app/assets/javascripts/rfc-actions.js`), with the Stories tab
open, every RFC action reloads the page onto the README tab. The per-story
action buttons on that tab likely do the same.

## Acceptance criteria

- Running any RFC action from the Stories (or any non-default) tab leaves that tab open afterwards.
- The story action buttons on the Stories tab keep the tab too.
- A DOM/e2e test drives an action from the Stories tab and asserts the tab after it.
- Same behaviour in the `rails/` twin, or a DEVIATIONS.md entry saying why not.
